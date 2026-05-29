import { Server as SocketServer } from 'socket.io';
import { Boletin, IBoletin } from '../models/Boletin';
import { Candidato } from '../models/Candidato';
import { redisService } from '../config/redis.service';
import { dbConfig } from '../config/db.config';
import { seedData } from '../seeders/initCandidatos';

let ioInstance: SocketServer | null = null;
let simulationInterval: NodeJS.Timeout | null = null;

// Array en memoria para simulación sin MongoDB
export let boletinesMemoria: any[] = [];

const CACHE_KEY_LATEST = 'boletin:latest';

export const setSocketIoInstance = (io: SocketServer) => {
  ioInstance = io;
};

/**
 * Recupera el último boletín disponible, primero intentando desde Redis
 * y haciendo fallback a MongoDB (o memoria).
 */
export const obtenerUltimoBoletin = async (): Promise<any | null> => {
  try {
    const cached = await redisService.get(CACHE_KEY_LATEST);
    if (cached) {
      return JSON.parse(cached);
    }

    if (dbConfig.isMemoryDb) {
      if (boletinesMemoria.length === 0) return null;
      const latest = boletinesMemoria[boletinesMemoria.length - 1];
      await redisService.set(CACHE_KEY_LATEST, JSON.stringify(latest));
      return latest;
    }

    // Fallback a MongoDB ordenando descendentemente por número de boletín
    const latestDb = await Boletin.findOne().sort({ numero_boletin: -1 }).lean();
    if (latestDb) {
      await redisService.set(CACHE_KEY_LATEST, JSON.stringify(latestDb));
      return latestDb;
    }

    return null;
  } catch (error) {
    console.error('[Worker Error] Error al obtener el último boletín:', error);
    return null;
  }
};

/**
 * Valida, persiste y distribuye un boletín electoral oficial.
 */
export const procesarNuevoBoletin = async (boletinData: Partial<IBoletin>): Promise<any | null> => {
  try {
    const numero = boletinData.numero_boletin;
    if (numero === undefined) throw new Error('Número de boletín no especificado');

    // 1. Control de duplicados contra Redis o MongoDB
    if (dbConfig.isMemoryDb) {
      const existeEnMemoria = boletinesMemoria.find(b => b.numero_boletin === numero);
      if (existeEnMemoria) {
        console.log(`[Worker Fallback] El boletín #${numero} ya existe en memoria. Ignorando.`);
        return existeEnMemoria;
      }
    } else {
      const existeEnDb = await Boletin.findOne({ numero_boletin: numero });
      if (existeEnDb) {
        console.log(`[Worker] El boletín #${numero} ya ha sido procesado previamente. Ignorando.`);
        return existeEnDb;
      }
    }

    // 2. Guardar en MongoDB (o en memoria)
    let boletinObjeto: any;
    if (dbConfig.isMemoryDb) {
      boletinObjeto = {
        _id: `mem_${Date.now()}_${numero}`,
        ...boletinData,
        fecha_emision: new Date()
      };
      boletinesMemoria.push(boletinObjeto);
      console.log(`[Worker Fallback] Boletín #${numero} guardado en memoria.`);
    } else {
      const nuevoBoletin = new Boletin(boletinData);
      const guardado = await nuevoBoletin.save();
      boletinObjeto = guardado.toObject();
      console.log(`[Worker] Boletín #${numero} guardado exitosamente en MongoDB.`);
    }

    // 3. Actualizar la caché rápida en Redis
    await redisService.set(CACHE_KEY_LATEST, JSON.stringify(boletinObjeto));

    // 4. Transmitir en tiempo real vía WebSockets (Socket.io)
    if (ioInstance) {
      ioInstance.emit('nuevo_boletin', boletinObjeto);
      console.log(`[Socket.io] Broadcasting exitoso del boletín #${numero} a los clientes conectados.`);
    }

    return boletinObjeto;
  } catch (error) {
    console.error('[Worker Error] Error procesando boletín:', error);
    return null;
  }
};

/**
 * Genera el siguiente boletín electoral simulado en base al estado anterior.
 */
export const generarSiguienteBoletinSimulado = async (): Promise<any | null> => {
  try {
    let ultimo: any = null;
    let candidatos: any[] = [];

    if (dbConfig.isMemoryDb) {
      ultimo = boletinesMemoria.length > 0 ? boletinesMemoria[boletinesMemoria.length - 1] : null;
      candidatos = seedData;
    } else {
      ultimo = await Boletin.findOne().sort({ numero_boletin: -1 });
      candidatos = await Candidato.find({}, { _id: 1, nombre: 1 });
    }

    if (candidatos.length === 0) {
      console.log('[Worker Simulator] No se puede simular sin candidatos registrados en la DB.');
      return null;
    }

    const totalMesas = 102500;
    let siguienteNumero = 1;
    let procesadas = 2000; // Iniciar en ~2% de mesas

    if (ultimo) {
      siguienteNumero = ultimo.numero_boletin + 1;
      procesadas = ultimo.mesas_escrutadas.procesadas + Math.floor(Math.random() * 6000) + 4000;
      if (procesadas >= totalMesas) {
        procesadas = totalMesas;
      }
    }

    const porcentaje = parseFloat(((procesadas / totalMesas) * 100).toFixed(2));

    // Porcentaje objetivo representativo aproximado para cada candidato
    // Fajardo: ~23%, Cepeda: ~21%, Valencia: ~19%, de la Espriella: ~17%, López: ~12%, Murillo: ~5%
    const coeficienteVotos = procesadas * 320; // Aproximadamente 320 votos promedio por mesa

    const resultados = candidatos.map((c: any) => {
      let targetPct = 0.16; // Base por defecto
      if (c.nombre.includes('Fajardo')) targetPct = 0.23;
      if (c.nombre.includes('Cepeda')) targetPct = 0.21;
      if (c.nombre.includes('Valencia')) targetPct = 0.19;
      if (c.nombre.includes('Espriella')) targetPct = 0.17;
      if (c.nombre.includes('López')) targetPct = 0.12;
      if (c.nombre.includes('Murillo')) targetPct = 0.05;

      // Sutil variación aleatoria regional
      const variacion = (Math.random() * 0.03) - 0.015;
      const pctActual = Math.max(0.01, targetPct + variacion);
      const votos = Math.floor(coeficienteVotos * pctActual);

      return {
        candidato_id: c._id,
        nombre: c.nombre,
        votos_totales: votos,
        porcentaje: 0 // Se recalcula abajo
      };
    });

    const votosBlanco = Math.floor(coeficienteVotos * 0.045);
    const votosNulos = Math.floor(coeficienteVotos * 0.015);

    const sumaVotosValidos = resultados.reduce((acc: number, curr: any) => acc + curr.votos_totales, 0) + votosBlanco + votosNulos;

    // Recalcular porcentajes
    resultados.forEach((r: any) => {
      r.porcentaje = parseFloat(((r.votos_totales / sumaVotosValidos) * 100).toFixed(2));
    });

    const nuevoBoletinData = {
      numero_boletin: siguienteNumero,
      fecha_emision: new Date(),
      mesas_escrutadas: {
        total: totalMesas,
        procesadas: procesadas,
        porcentaje: porcentaje
      },
      resultados_candidatos: resultados,
      votos_en_blanco: votosBlanco,
      votos_nulos: votosNulos
    };

    return await procesarNuevoBoletin(nuevoBoletinData as any);
  } catch (error) {
    console.error('[Worker Simulator Error] Error al generar boletín:', error);
    return null;
  }
};

/**
 * Inicia la tarea de simulación automática en segundo plano cada 5 minutos (300000 ms)
 */
export const iniciarSimuladorBoletines = () => {
  if (simulationInterval) return;

  console.log('[Worker] Iniciando planificador de simulación automática (cada 5 minutos)...');
  simulationInterval = setInterval(async () => {
    console.log('[Worker] Disparando simulación automática periódica de Boletín.');
    await generarSiguienteBoletinSimulado();
  }, 300000);
};

/**
 * Detiene el simulador en segundo plano
 */
export const detenerSimuladorBoletines = () => {
  if (simulationInterval) {
    clearInterval(simulationInterval);
    simulationInterval = null;
    console.log('[Worker] Simulador automático detenido.');
  }
};

/**
 * Reinicia la base de datos de boletines para volver a empezar la simulación desde el Boletín #1
 */
export const reiniciarSimulacionBoletines = async (): Promise<boolean> => {
  try {
    if (dbConfig.isMemoryDb) {
      boletinesMemoria = [];
    } else {
      await Boletin.deleteMany({});
    }
    await redisService.del(CACHE_KEY_LATEST);
    console.log('[Worker] Simulación reiniciada. Se han borrado todos los boletines previos.');
    return true;
  } catch (error) {
    console.error('[Worker Error] Error al reiniciar simulación:', error);
    return false;
  }
};
