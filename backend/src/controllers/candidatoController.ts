import { FastifyRequest, FastifyReply } from 'fastify';
import { Candidato } from '../models/Candidato';
import { dbConfig } from '../config/db.config';
import { seedData } from '../seeders/initCandidatos';

/**
 * Recupera todos los perfiles de candidatos oficiales con sus propuestas anidadas.
 * Emplea proyecciones eficientes de MongoDB y cuenta con fallback de tolerancia a fallos en memoria.
 */
export const getCandidatos = async (request: FastifyRequest, reply: FastifyReply) => {
  try {
    // Si la base de datos física está en modo de simulación en memoria de respaldo
    if (dbConfig.isMemoryDb) {
      return reply.status(200).send(seedData);
    }

    // Consulta altamente optimizada mediante proyección selectiva de campos
    const candidatos = await Candidato.find(
      {},
      {
        nombre: 1,
        partido: 1,
        foto_url: 1,
        biografia: 1,
        programa_oficial_url: 1,
        propuestas: 1,
        fecha_registro: 1
      }
    ).lean();

    return reply.status(200).send(candidatos);
  } catch (error) {
    request.log.error(error);
    return reply.status(500).send({
      error: 'Internal Server Error',
      message: 'No se pudieron recuperar los candidatos oficiales de la base de datos.'
    });
  }
};

/**
 * Sembrador de datos en base de datos física si no existen perfiles
 */
export const seedCandidatosIfNeeded = async () => {
  try {
    if (dbConfig.isMemoryDb) {
      console.log('[Database] Modo memoria activo. Omitiendo sembrado físico.');
      return;
    }

    const count = await Candidato.countDocuments();
    if (count > 0) {
      console.log('[Database] Candidatos ya existentes en MongoDB. Omitiendo sembrado inicial.');
      return;
    }

    console.log('[Database] La colección está vacía. Iniciando sembrado automático de candidatos 2026...');
    await Candidato.insertMany(seedData);
    console.log('[Database] ¡Candidatos 2026 sembrados exitosamente en MongoDB!');
  } catch (error) {
    console.error('[Database Error] Fallo al sembrar candidatos presidenciales:', error);
  }
};
