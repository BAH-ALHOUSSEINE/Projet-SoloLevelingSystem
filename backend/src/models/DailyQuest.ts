import mongoose, { Schema, Document, Types } from 'mongoose';
import { physicalExerciseSchema } from './PhysiqueExercice';
import { mentalExerciseSchema } from './MentalExercice';
import { spiritualExerciseSchema } from './SpiritualExercice';

export interface IDailyQuest extends Document {
  userId: Types.ObjectId;
  physique?: any;
  mental?: any; // Array of references to MentalExercise
  spiritual?: any; // Array of references to SpiritualExercise
}

const dailyQuestSchema = new Schema<IDailyQuest>({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
  physique: { type: physicalExerciseSchema, required: false },
  mental: { type: mentalExerciseSchema, required: false },
  spiritual: { type: spiritualExerciseSchema, required: false },
  
});

export default mongoose.model<IDailyQuest>('DailyQuest', dailyQuestSchema);
