import { useEffect, useState, useRef } from 'react';
import { io, Socket } from 'socket.io-client';

export interface IMesasEscrutadas {
  total: number;
  procesadas: number;
  porcentaje: number;
}

export interface IResultadoCandidato {
  candidato_id: string;
  nombre: string;
  votos_totales: number;
  porcentaje: number;
}

export interface IBoletin {
  _id: string;
  numero_boletin: number;
  fecha_emision: string;
  mesas_escrutadas: IMesasEscrutadas;
  resultados_candidatos: IResultadoCandidato[];
  votos_en_blanco: number;
  votos_nulos: number;
}

export const useWebSocket = (serverUrl: string = import.meta.env.VITE_API_URL || 'http://127.0.0.1:3001') => {
  const [boletin, setBoletin] = useState<IBoletin | null>(null);
  const [isConnected, setIsConnected] = useState<boolean>(false);
  const [isConnecting, setIsConnecting] = useState<boolean>(true);
  const socketRef = useRef<Socket | null>(null);

  useEffect(() => {
    setIsConnecting(true);
    console.log(`[WebSocket] Conectando a ${serverUrl}...`);

    // Inicializar socket con reconexión automática habilitada
    const socket = io(serverUrl, {
      reconnectionAttempts: 10,
      reconnectionDelay: 2000,
    });

    socketRef.current = socket;

    socket.on('connect', () => {
      console.log('[WebSocket] ¡Conectado al servidor de tiempo real con ID:', socket.id);
      setIsConnected(true);
      setIsConnecting(false);
    });

    socket.on('disconnect', () => {
      console.log('[WebSocket] Conexión cerrada.');
      setIsConnected(false);
      setIsConnecting(false);
    });

    socket.on('nuevo_boletin', (data: IBoletin) => {
      console.log('[WebSocket] Nuevo boletín recibido:', data.numero_boletin);
      setBoletin(data);
    });

    // Cargar boletín inicial de forma proactiva mediante API REST en caso de retardo
    fetch(`${serverUrl}/api/boletines/ultimo`)
      .then((res) => {
        if (res.ok) return res.json();
        throw new Error('Sin boletín inicial');
      })
      .then((data) => {
        console.log('[WebSocket Fallback] Cargado boletín inicial por HTTP REST');
        setBoletin(data);
      })
      .catch(() => {
        console.log('[WebSocket Fallback] No hay boletines históricos listos aún.');
      });

    // Cleanup al desmontar el Hook
    return () => {
      if (socketRef.current) {
        socketRef.current.disconnect();
        socketRef.current = null;
      }
    };
  }, [serverUrl]);

  return {
    boletin,
    isConnected,
    isConnecting
  };
};
