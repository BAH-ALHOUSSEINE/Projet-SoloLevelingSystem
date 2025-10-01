import mongoose, { Schema, Document } from 'mongoose';

export interface IUserStats extends Document {
  userId: mongoose.Types.ObjectId;
  hp: number;
  mp: number;
  stm: number;
  fatigue: number;
  exp: number;

  str: number;
  agi: number;
  vit: number;
  int: number;
  per: number;
  wis: number;
}

const userStatsSchema: Schema = new Schema({
  userId: { type: mongoose.Types.ObjectId, ref: 'User', required: true, unique: true },
  hp: { type: Number, default: 100 },
  mp: { type: Number, default: 100 },
  stm: { type: Number, default: 100 },
  fatigue: { type: Number, default: 0 },
  exp: { type: Number, default: 0 },

  str: { type: Number, default: 10 },
  agi: { type: Number, default: 10 },
  vit: { type: Number, default: 10 },
  int: { type: Number, default: 10 },
  per: { type: Number, default: 10 },
  wis: { type: Number, default: 10 },
}, { timestamps: true });

const UserStats = mongoose.model<IUserStats>('UserStats', userStatsSchema);
export default UserStats;
