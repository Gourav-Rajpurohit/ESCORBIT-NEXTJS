import mongoose from 'mongoose';

/**
 * Global variable to cache the Mongoose connection across hot Lambda invocations.
 * This prevents Vercel from exhausting the MongoDB connection pool.
 */
let cached = global.mongoose;

if (!cached) {
  cached = global.mongoose = { conn: null, promise: null };
}

/**
 * Establishes a singleton MongoDB connection using Mongoose with Serverless caching.
 */
const connectDB = async () => {
  if (cached.conn) {
    return cached.conn;
  }

  if (!cached.promise) {
    const connString = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/escorbit';
    console.log('Connecting to MongoDB...');

    cached.promise = mongoose.connect(connString, {
      autoIndex: true,
      maxPoolSize: 10, // Optimize for serverless limits
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000,
    }).then((mongooseInstance) => {
      console.log(`MongoDB Connected: ${mongooseInstance.connection.host} [DB: ${mongooseInstance.connection.name}]`);
      return mongooseInstance;
    }).catch((error) => {
      cached.promise = null;
      console.error(`MongoDB Connection Error: ${error.message}`);
      throw error;
    });
  }

  try {
    cached.conn = await cached.promise;
  } catch (e) {
    cached.promise = null;
    throw e;
  }

  return cached.conn;
};

export default connectDB;
