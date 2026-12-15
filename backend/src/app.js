import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import connectDatabase from './config/database.js';
import { generalLimiter } from './middleware/rateLimits.js';
import { handleErrors, routeNotFound } from './middleware/handleErrors.js';
import adminRoutes from './routes/adminRoutes.js';
import contactRoutes from './routes/contactRoutes.js';
import galleryRoutes from './routes/galleryRoutes.js';
import imageUploadRoutes from './routes/imageUploadRoutes.js';
import newsletterRoutes from './routes/newsletterRoutes.js';
import orderRoutes from './routes/orderRoutes.js';
import productRoutes from './routes/productRoutes.js';
import reviewRoutes from './routes/reviewRoutes.js';
import settingsRoutes from './routes/settingsRoutes.js';
import { AppError } from './utils/AppError.js';

const app = express();

app.set('trust proxy', 1);
app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }));

const splitList = (value) => (value || '').split(',').map((v) => v.trim().replace(/\/+$/, '')).filter(Boolean);
const allowedOrigins = [
  ...splitList(process.env.CLIENT_URL),
  ...splitList(process.env.ADMIN_URL),
  ...(process.env.NODE_ENV === 'production'
    ? []
    : ['http://localhost:3000', 'http://localhost:5173', 'http://localhost:5174']),
];

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) return callback(null, true);
      callback(new Error(`CORS: origin ${origin} not allowed`));
    },
  })
);

app.use(express.json({ limit: '1mb' }));
app.use(generalLimiter);

app.get('/', (req, res) => res.json({ status: 'ok' }));

// Every API route needs the database: connect (or reuse the open connection) first.
app.use('/api', async (req, res, next) => {
  try {
    await connectDatabase();
    next();
  } catch (error) {
    console.error(`Database error: ${error.message}`);
    next(new AppError(503, 'DATABASE_UNAVAILABLE', 'Service is temporarily unavailable'));
  }
});

app.get('/api/health', (req, res) => res.json({ status: 'ok' }));
app.use('/api/products', productRoutes);
app.use('/api/gallery', galleryRoutes);
app.use('/api/reviews', reviewRoutes);
app.use('/api/contact', contactRoutes);
app.use('/api/settings', settingsRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/newsletter', newsletterRoutes);
app.use('/api/upload', imageUploadRoutes);

app.use(routeNotFound);
app.use(handleErrors);

export default app;
