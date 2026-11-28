import mongoose from 'mongoose';
import { isMongoMode } from './store.js';

export async function connectDB() {
  if (!isMongoMode()) {
    console.log('Database mode: local JSON (no MongoDB setup required).');
    return;
  }
  if (!process.env.MONGO_URI) throw new Error('MONGO_URI is missing. Set DB_MODE=json for the simple local mode or add your MongoDB URI.');
  await mongoose.connect(process.env.MONGO_URI);
  console.log('MongoDB connected.');
}
