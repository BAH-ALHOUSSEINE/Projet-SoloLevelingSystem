// PhysiqueExercice.ts
import mongoose from 'mongoose';
const { Schema } = mongoose;

const exerciseSchema = new Schema({
  name: String,
  // ...
}, { _id: false });

export const physicalExerciseSchema = new Schema({
  exercice: [exerciseSchema],
  etat: { type: Boolean, default: false },
}, { _id: false });

// Export the model if you need it elsewhere, but for embedding in DailyQuest, 
// you only want the schema
export default mongoose.model('PhysiqueExercice', physicalExerciseSchema);
