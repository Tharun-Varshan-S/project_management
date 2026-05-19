import mongoose from 'mongoose';

export async function connectDatabase() {
  const uri = process.env.MONGODB_URI;

  if (!uri) {
    console.warn('MONGODB_URI not set, running FlowSync in demo data mode.');
    return false;
  }

  mongoose.set('strictQuery', true);
  await mongoose.connect(uri, {
    autoIndex: true
  });

  console.log('MongoDB connected');
  return true;
}
