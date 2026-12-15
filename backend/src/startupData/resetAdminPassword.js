import 'dotenv/config';
import mongoose from 'mongoose';
import Admin from '../models/Admin.js';

const run = async () => {
  try {
    const { ADMIN_USERNAME, ADMIN_PASSWORD, MONGO_URI } = process.env;
    if (!MONGO_URI || !ADMIN_USERNAME || !ADMIN_PASSWORD) {
      throw new Error('Set MONGO_URI, ADMIN_USERNAME and ADMIN_PASSWORD in .env first');
    }
    if (ADMIN_PASSWORD.length < 8) throw new Error('ADMIN_PASSWORD must be at least 8 characters');

    await mongoose.connect(MONGO_URI);
    const admin = await Admin.findOne({ username: ADMIN_USERNAME.trim().toLowerCase() });
    if (!admin) throw new Error('No admin with that username. Run `npm run create-admin` instead.');

    admin.password = ADMIN_PASSWORD;
    await admin.save();
    console.log('Password updated.');
  } catch (error) {
    console.error('Error:', error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.connection.close();
  }
};

run();
