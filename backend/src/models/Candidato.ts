import { Schema, model, Document } from 'mongoose';

export interface IPropuesta {
  eje_id: string;
  eje_nombre: string;
  resumen_ejecutivo: string;
  puntos_clave: string[];
}

export interface ICandidato extends Document {
  nombre: string;
  partido: string;
  foto_url: string;
  biografia: string;
  programa_oficial_url: string;
  propuestas: IPropuesta[];
  fecha_registro: Date;
}

const PropuestaSchema = new Schema<IPropuesta>({
  eje_id: { type: String, required: true },
  eje_nombre: { type: String, required: true },
  resumen_ejecutivo: { type: String, required: true },
  puntos_clave: { type: [String], required: true }
}, { _id: false });

const CandidatoSchema = new Schema<ICandidato>({
  nombre: { type: String, required: true, trim: true },
  partido: { type: String, required: true, trim: true },
  foto_url: { type: String, required: true },
  biografia: { type: String, required: true },
  programa_oficial_url: { type: String, required: true },
  propuestas: { type: [PropuestaSchema], default: [] },
  fecha_registro: { type: Date, default: Date.now }
});

// Índice compuesto y de texto optimizado para búsquedas
CandidatoSchema.index({ nombre: 'text', partido: 'text', 'propuestas.resumen_ejecutivo': 'text' });

export const Candidato = model<ICandidato>('Candidato', CandidatoSchema, 'candidatos');
