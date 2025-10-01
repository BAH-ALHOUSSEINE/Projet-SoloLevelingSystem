import mongoose, { Schema, Document } from 'mongoose';



const exerciseSchema = new Schema({
  name: String,
  // ...
}, { _id: false });

export const spiritualExerciseSchema = new Schema({
  exercice: [exerciseSchema],
  etat: { type: Boolean, default: false },
}, { _id: false });

export default mongoose.model('SpiritualExercice',spiritualExerciseSchema );
