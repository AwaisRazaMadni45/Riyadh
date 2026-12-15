import 'dotenv/config';
import mongoose from 'mongoose';
import Admin from '../models/Admin.js';

const run = async () => {
  try {
    const { ADMIN_USERNAME, ADMIN_PASSWORD, MONGO_URI } = process.env;
    if (!MONGO_URI) throw new Error('Set MONGO_URI in .env first');
    if (!ADMIN_USERNAME || !ADMIN_PASSWORD) throw new Error('Set ADMIN_USERNAME and ADMIN_PASSWORD in .env first');
    if (ADMIN_PASSWORD.length < 8) throw new Error('ADMIN_PASSWORD must be at least 8 characters');

    await mongoose.connect(MONGO_URI);
    const username = ADMIN_USERNAME.trim().toLowerCase();
    if (await Admin.findOne({ username })) {
      console.log(`Admin "${username}" already exists. Nothing to do.`);
    } else {
      await Admin.create({ username, password: ADMIN_PASSWORD });
      console.log(`Admin "${username}" created. You can now log in.`);
    }
  } catch (error) {
    console.error('Error:', error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.connection.close();
  }
};

run();
