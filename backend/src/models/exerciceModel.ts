import mongoose, { Schema, Document } from 'mongoose';

export interface IExercise extends Document {
  name: string;
  bodyPart: string;
  equipment: string;
  target: string;
  etat  : boolean;
}

const exerciseSchema: Schema = new Schema({
  name: { type: String, required: true },
  bodyPart: { type: String, required: true },
  equipment: { type: String, required: true },
  target: { type: String, required: true },
  etat: { type: Boolean, required: false, default: false }
});

module.exports =  mongoose.model('Exercice', exerciseSchema);
