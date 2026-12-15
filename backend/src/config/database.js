import mongoose from 'mongoose';

let connecting = null;

// Safe to call on every request (serverless): reuses the open connection.
export default async function connectDatabase() {
  if (mongoose.connection.readyState === 1) return mongoose.connection;
  if (!process.env.MONGO_URI) throw new Error('MONGO_URI is not set');
  if (!connecting) {
    connecting = mongoose
      .connect(process.env.MONGO_URI, { serverSelectionTimeoutMS: 10000 })
      .then((m) => {
        console.log(`MongoDB connected: ${m.connection.host}`);
        return m.connection;
      })
      .catch((error) => {
        connecting = null;
        throw error;
      });
  }
  return connecting;
}
