import { AppError } from '../utils/AppError.js';

export const routeNotFound = (req, res, next) => {
  next(new AppError(404, 'NOT_FOUND', 'Route not found'));
};

function normalise(err) {
  if (err instanceof AppError) return err;

  if (err.name === 'ValidationError' && err.errors) {
    const field = Object.keys(err.errors)[0];
    return new AppError(400, 'VALIDATION_ERROR', err.message, { field });
  }
  if (err.name === 'CastError') return new AppError(400, 'INVALID_ID', 'Invalid value');
  if (err.code === 11000) return new AppError(409, 'DUPLICATE', 'This record already exists');
  if (err.name === 'MulterError') {
    if (err.code === 'LIMIT_FILE_SIZE') return new AppError(413, 'FILE_TOO_LARGE', 'Image is larger than 8 MB');
    if (err.code === 'LIMIT_FILE_COUNT' || err.code === 'LIMIT_UNEXPECTED_FILE') {
      return new AppError(400, 'TOO_MANY_FILES', 'Too many images in one upload');
    }
    return new AppError(400, 'UPLOAD_FAILED', err.message);
  }
  if (err.type === 'entity.parse.failed') return new AppError(400, 'BAD_JSON', 'Invalid request body');
  if (err.type === 'entity.too.large') return new AppError(413, 'BODY_TOO_LARGE', 'Request is too large');
  if (err.message && err.message.startsWith('CORS')) return new AppError(403, 'CORS_BLOCKED', 'Origin not allowed');
  return err;
}

// eslint-disable-next-line no-unused-vars
export const handleErrors = (rawError, req, res, next) => {
  const err = normalise(rawError);
  const known = err instanceof AppError;
  const status = known ? err.status : 500;

  if (!known) console.error(rawError);

  res.status(status).json({
    code: known ? err.code : 'SERVER_ERROR',
    message: known ? err.message : 'Something went wrong on the server',
    details: known ? err.details : undefined,
  });
};
