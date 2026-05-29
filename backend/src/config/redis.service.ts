import Redis from 'ioredis';

class RedisService {
  private client: Redis | null = null;
  private isFallbackMode = false;
  private memoryCache = new Map<string, string>();

  constructor() {
    const redisUri = process.env.REDIS_URI || 'redis://127.0.0.1:6379';
    console.log(`[Redis] Intentando conectar a la instancia de Redis: ${redisUri}`);

    try {
      this.client = new Redis(redisUri, {
        maxRetriesPerRequest: 1,
        connectTimeout: 2000,
        retryStrategy: (times) => {
          if (times > 2) {
            // Activar fallback después de 2 reintentos fallidos
            this.activateMemoryFallback();
            return null; // Detiene los reintentos
          }
          return Math.min(times * 100, 1000);
        }
      });

      this.client.on('error', (err) => {
        // Log sutil para evitar ruido excesivo
        if (!this.isFallbackMode) {
          console.warn('[Redis Warning] Error en la conexión de Redis. Se utilizará caché en memoria de respaldo.');
          this.activateMemoryFallback();
        }
      });

      this.client.on('connect', () => {
        console.log('[Redis] ¡Conexión establecida exitosamente con el servidor de caché Redis!');
        this.isFallbackMode = false;
      });
    } catch (e) {
      this.activateMemoryFallback();
    }
  }

  private activateMemoryFallback() {
    if (!this.isFallbackMode) {
      this.isFallbackMode = true;
      console.log('[Redis Fallback] Caché en memoria ACTIVA (No se requiere servidor físico de Redis).');
    }
  }

  public async get(key: string): Promise<string | null> {
    if (this.isFallbackMode || !this.client) {
      return this.memoryCache.get(key) || null;
    }
    try {
      return await this.client.get(key);
    } catch (e) {
      return this.memoryCache.get(key) || null;
    }
  }

  public async set(key: string, value: string, ttlSeconds?: number): Promise<void> {
    if (this.isFallbackMode || !this.client) {
      this.memoryCache.set(key, value);
      return;
    }
    try {
      if (ttlSeconds) {
        await this.client.set(key, value, 'EX', ttlSeconds);
      } else {
        await this.client.set(key, value);
      }
    } catch (e) {
      this.memoryCache.set(key, value);
    }
  }

  public async del(key: string): Promise<void> {
    if (this.isFallbackMode || !this.client) {
      this.memoryCache.delete(key);
      return;
    }
    try {
      await this.client.del(key);
    } catch (e) {
      this.memoryCache.delete(key);
    }
  }
}

export const redisService = new RedisService();
