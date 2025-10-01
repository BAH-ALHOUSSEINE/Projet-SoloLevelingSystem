import mongoose, { Schema, Document } from 'mongoose';

// Define the User interface (TypeScript interface for strong typing)
export interface IUser extends Document {
  _id: mongoose.Types.ObjectId;
  username: string;
  email: string;
  password: string;
  race: string;
  title: string;
  nationality: string;
  location: string;
  rank: string;
  level: number;
  createdAt: Date;
  updatedAt: Date;
}

// Create the schema for User
const userSchema: Schema = new Schema({
  _id: { type: mongoose.Types.ObjectId, auto: true },
  username: { type: String, required: true},
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true }, // Should be hashed before saving
  race: { type: String, required: true, enum: ['Hunter', 'Mage', 'Warrior', 'Assassin', 'Healer'] }, // Example races
  title: { type: String, required: true }, // Job title
  nationality: { type: String, required: true }, // Selected nationality
  location: { type: String, required: true }, // Selected location
  rank: { type: String, default: 'E-Rank' }, // Default starting rank
  level: { type: Number, default: 1 }, // Default starting level
}, { timestamps: true }); // Automatically adds `createdAt` and `updatedAt`

// Create the model from the schema
const User = mongoose.model<IUser>('User', userSchema);

export default User;
