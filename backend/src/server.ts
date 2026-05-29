import fastify from 'fastify';
import cors from '@fastify/cors';
import { Server as SocketServer } from 'socket.io';
import mongoose from 'mongoose';
import * as dotenv from 'dotenv';

// Importaciones locales de controladores y utilidades
import { getCandidatos, seedCandidatosIfNeeded } from './controllers/candidatoController';
import { dbConfig } from './config/db.config';
import {
  setSocketIoInstance,
  iniciarSimuladorBoletines,
  generarSiguienteBoletinSimulado,
  reiniciarSimulacionBoletines,
  obtenerUltimoBoletin
} from './workers/boletin.worker';

// Cargar variables de entorno
dotenv.config();

const port = parseInt(process.env.PORT || '3001', 10);
const mongodbUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/votolegal';

// Inicializar Fastify
const app = fastify({ logger: { level: 'info' } });

// Configurar WebSockets (Socket.io) acoplado directamente al servidor HTTP nativo de Fastify
const io = new SocketServer(app.server, {
  cors: {
    origin: '*', // Permitir conexiones desde cualquier origen en desarrollo
    methods: ['GET', 'POST']
  }
});

// Registrar Socket.io en el Worker para posibilitar broadcasts masivos
setSocketIoInstance(io);

// Socket.io: Gestión de conexiones de clientes
io.on('connection', async (socket) => {
  console.log(`[Socket.io] Cliente conectado: ${socket.id}`);

  // Enviar el último boletín disponible al instante de la conexión para evitar pantalla vacía
  const ultimoBoletin = await obtenerUltimoBoletin();
  if (ultimoBoletin) {
    socket.emit('nuevo_boletin', ultimoBoletin);
    console.log(`[Socket.io] Boletín inicial enviado al cliente: ${socket.id}`);
  }

  socket.on('disconnect', () => {
    console.log(`[Socket.io] Cliente desconectado: ${socket.id}`);
  });
});

// Función de Bootstrap (Arranque de Conexiones e inicio del servidor)
const startServer = async () => {
  try {
    // 1. REGISTRAR CORS (Esencial para llamadas cruzadas desde puerto 3000)
    await app.register(cors, {
      origin: '*',
      methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS']
    });

    // 2. REGISTRAR RUTAS
    app.get('/api/candidatos', getCandidatos);

    app.get('/api/boletines/ultimo', async (request, reply) => {
      const ultimoBoletin = await obtenerUltimoBoletin();
      if (!ultimoBoletin) {
        return reply.status(200).send(null); // Retornar nulo de forma limpia para indicar ausencia de boletines
      }
      return reply.status(200).send(ultimoBoletin);
    });

    // Endpoint interactivo para forzar simulación de boletines al instante
    app.post('/api/boletines/simular', async (request, reply) => {
      const nuevoBoletin = await generarSiguienteBoletinSimulado();
      if (!nuevoBoletin) {
        return reply.status(500).send({
          message: 'No se pudo generar el boletín simulado. Asegúrate de tener candidatos sembrados.'
        });
      }
      return reply.status(201).send({
        message: 'Boletín simulado e inyectado con éxito en tiempo real.',
        boletin: nuevoBoletin
      });
    });

    // Endpoint interactivo para reiniciar el contador de votaciones
    app.post('/api/boletines/reiniciar', async (request, reply) => {
      const exito = await reiniciarSimulacionBoletines();
      if (!exito) {
        return reply.status(500).send({ message: 'Error al reiniciar la simulación.' });
      }
      return reply.status(200).send({
        message: 'Simulación electoral reiniciada. Base de datos de preconteo vaciada.'
      });
    });

    console.log('[Database] Conectando a MongoDB...');
    // Timeout de 2.5 segundos
    await mongoose.connect(mongodbUri, { serverSelectionTimeoutMS: 2500 });
    console.log('[Database] ¡Conexión establecida con éxito en MongoDB!');
    
    // Sembrar candidatos predeterminados de no existir perfiles previos
    await seedCandidatosIfNeeded();
  } catch (error) {
    console.warn('\n⚠️ [Database Warning] No se pudo establecer conexión con MongoDB en 127.0.0.1:27017.');
    console.warn('💡 [Database Fallback] Habilitando adaptador de BASE DE DATOS EN MEMORIA de respaldo para VotoLegal.');
    console.warn('🚀 El sistema iniciará al 100% de su capacidad sin requerir base de datos física local.\n');
    dbConfig.isMemoryDb = true;
  }

  try {
    // Iniciar worker simulador periódico en segundo plano
    iniciarSimuladorBoletines();

    // Iniciar el listener usando el método listen nativo de Fastify para compilar el pipeline
    await app.listen({ port, host: '0.0.0.0' });

    console.log(`\n======================================================`);
    console.log(`🚀 SERVIDOR VOTOLEGAL CORRIENDO EN EL PUERTO: ${port}`);
    console.log(`📡 WebSocket listo para broadcast de preconteo`);
    console.log(`🤖 Simulador automático de boletines activo (5 min)`);
    if (dbConfig.isMemoryDb) {
      console.log(`💾 BASE DE DATOS: Modo En Memoria (Failsafe) 💾`);
    } else {
      console.log(`💾 BASE DE DATOS: Conectada a MongoDB (Producción) 💾`);
    }
    console.log(`======================================================\n`);
  } catch (err) {
    app.log.error(err);
    process.exit(1);
  }
};

startServer();
