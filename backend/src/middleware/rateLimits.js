import rateLimit from 'express-rate-limit';
import { AppError } from '../utils/AppError.js';

const make = (windowMinutes, limit) =>
  rateLimit({
    windowMs: windowMinutes * 60 * 1000,
    limit,
    standardHeaders: 'draft-7',
    legacyHeaders: false,
    handler: (req, res, next) =>
      next(new AppError(429, 'RATE_LIMITED', 'Too many attempts, please try again later')),
  });

export const generalLimiter = make(15, 400);
export const loginLimiter = make(15, 10);
export const publicFormLimiter = make(15, 8);
