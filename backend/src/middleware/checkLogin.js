import jwt from 'jsonwebtoken';
import { AppError } from '../utils/AppError.js';

// Protects admin-only routes: a valid login token must be sent with the request.
export default function checkLogin(req, res, next) {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;
  if (!token) return next(new AppError(401, 'UNAUTHORIZED', 'Please log in'));

  try {
    req.admin = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch (error) {
    const expired = error.name === 'TokenExpiredError';
    next(
      new AppError(
        401,
        expired ? 'TOKEN_EXPIRED' : 'UNAUTHORIZED',
        expired ? 'Your session has expired, please log in again' : 'Please log in'
      )
    );
  }
}
