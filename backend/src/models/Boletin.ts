import { Schema, model, Document, Types } from 'mongoose';

export interface IResultadoCandidato {
  candidato_id: Types.ObjectId;
  nombre: string;
  votos_totales: number;
  porcentaje: number;
}

export interface IMesasEscrutadas {
  total: number;
  procesadas: number;
  porcentaje: number;
}

export interface IBoletin extends Document {
  numero_boletin: number;
  fecha_emision: Date;
  mesas_escrutadas: IMesasEscrutadas;
  resultados_candidatos: IResultadoCandidato[];
  votos_en_blanco: number;
  votos_nulos: number;
}

const ResultadoCandidatoSchema = new Schema<IResultadoCandidato>({
  candidato_id: { type: Schema.Types.ObjectId, ref: 'Candidato', required: true },
  nombre: { type: String, required: true },
  votos_totales: { type: Number, required: true },
  porcentaje: { type: Number, required: true }
}, { _id: false });

const MesasEscrutadasSchema = new Schema<IMesasEscrutadas>({
  total: { type: Number, required: true },
  procesadas: { type: Number, required: true },
  porcentaje: { type: Number, required: true }
}, { _id: false });

const BoletinSchema = new Schema<IBoletin>({
  numero_boletin: { type: Number, required: true, unique: true },
  fecha_emision: { type: Date, default: Date.now },
  mesas_escrutadas: { type: MesasEscrutadasSchema, required: true },
  resultados_candidatos: { type: [ResultadoCandidatoSchema], default: [] },
  votos_en_blanco: { type: Number, required: true },
  votos_nulos: { type: Number, required: true }
});

// Índice único y ascendente en número de boletín oficial
BoletinSchema.index({ numero_boletin: 1 }, { unique: true });

export const Boletin = model<IBoletin>('Boletin', BoletinSchema, 'boletines_votos');
