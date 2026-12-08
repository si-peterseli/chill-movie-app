import { ValidationError, UniqueConstraintError, ForeignKeyConstraintError, DatabaseError, ConnectionError, TimeoutError, EmptyResultError } from "sequelize";
import ApiError from "../utils/ApiError.js";

// 404 untuk route yang tidak ada
const notFound = (req, _res, next) => {
  next(new ApiError(404, `Route ${req.method} ${req.originalUrl} not found`));
};

// Mengubah berbagai jenis error menjadi ApiError
const errorConverter = (err, _req, _res, next) => {
  if (err instanceof ApiError) return next(err);

  let error;

  if (err.type === 'entity.parse.failed') {
    error = new ApiError(400, 'Invalid JSON format');
  } else if (err.type === 'entity.too.large') {
    error = new ApiError(413, 'The request size is too large');
  }
  // --- Sequelize ---
  // Catatan: UniqueConstraintError turunan ValidationError, jadi harus dicek lebih dulu
  else if (err instanceof UniqueConstraintError) {
    const field = Object.keys(err.fields || {})[0] || 'data';
    error = new ApiError(409, `${field} is already in use`);
  } else if (err instanceof ValidationError) {
    const details = err.errors.map((e) => ({ field: e.path, message: e.message }));
    error = new ApiError(422, 'Validation failed', details);
  } else if (err instanceof ForeignKeyConstraintError) {
    error = new ApiError(409, `Referenced data for '${err.index || err.fields || 'relation'}' is invalid or still in use`);
  } else if (err instanceof EmptyResultError) {
    error = new ApiError(404, 'Data not found');
  } else if (err instanceof TimeoutError || err instanceof ConnectionError) {
    // Database tidak bisa dijangkau: bukan salah client
    error = new ApiError(503, 'Service temporarily unavailable', null, false);
    error.stack = err.stack;
    error.originalMessage = err.message;
  } else if (err instanceof DatabaseError) {
    // Error query/SQL (bug) -> jangan bocorkan detail ke client
    error = new ApiError(500, 'Internal server error', null, false);
    error.stack = err.stack;
    error.originalMessage = err.parent?.sqlMessage || err.message;
  } else if (err.statusCode && err.statusCode < 500) {
    error = new ApiError(err.statusCode, err.message);
  } else {
    // Error tak terduga (bug)
    error = new ApiError(500, 'Internal server error', null, false);
    error.stack = err.stack;
    error.originalMessage = err.message;
  }

  return next(error);
};

const errorHandler = (err, req, res, next) => {
  if (res.headersSent) return next(err);

  const meta = { method: req.method, url: req.originalUrl, ip: req.ip, statusCode: err.statusCode };

  if (err.statusCode >= 500) {
    console.error(err.originalMessage || err.message, { ...meta, stack: err.stack });
  } else {
    console.warn(err.message, meta);
  }

  return res.status(err.statusCode).json({
    success: false,
    message: err.message,
    ...(err.errors && { errors: err.errors }),
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  });
};

export { notFound, errorConverter, errorHandler };