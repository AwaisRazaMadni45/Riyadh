import mongoose from 'mongoose';
import { AppError } from './AppError.js';

const CONTROL_CHARS = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;

function invalid(field, message) {
  return new AppError(400, 'VALIDATION_ERROR', message, { field });
}

export function str(value, { field = 'field', max = 200, min = 0, required = false, multiline = false } = {}) {
  if (value === undefined || value === null || value === '') {
    if (required) throw invalid(field, `${field} is required`);
    return '';
  }
  if (typeof value !== 'string') throw invalid(field, `${field} must be text`);
  let text = value.replace(CONTROL_CHARS, '').trim();
  if (!multiline) text = text.replace(/\s+/g, ' ');
  if (required && text.length === 0) throw invalid(field, `${field} is required`);
  if (text.length < min) throw invalid(field, `${field} is too short`);
  if (text.length > max) throw invalid(field, `${field} is too long (max ${max})`);
  return text;
}

// { ar, en } text. required: 'both' | 'any' | false
export function bilingual(value, { field = 'field', max = 200, required = false, multiline = false } = {}) {
  const source = value && typeof value === 'object' && !Array.isArray(value) ? value : {};
  const ar = str(source.ar, { field: `${field}.ar`, max, multiline });
  const en = str(source.en, { field: `${field}.en`, max, multiline });
  if (required === 'both') {
    if (!ar) throw invalid(`${field}.ar`, `${field}.ar is required`);
    if (!en) throw invalid(`${field}.en`, `${field}.en is required`);
  }
  if (required === 'any' && !ar && !en) throw invalid(field, `${field} is required`);
  return { ar, en };
}

export function oneOf(value, allowed, field = 'field', { required = true } = {}) {
  if (value === undefined || value === null || value === '') {
    if (required) throw invalid(field, `${field} is required`);
    return undefined;
  }
  if (typeof value !== 'string' || !allowed.includes(value)) {
    throw invalid(field, `${field} has an invalid value`);
  }
  return value;
}

export function integer(value, { field = 'field', min = 0, max = 1_000_000, required = true } = {}) {
  if (value === undefined || value === null || value === '') {
    if (required) throw invalid(field, `${field} is required`);
    return undefined;
  }
  const n = Number(value);
  if (!Number.isInteger(n) || n < min || n > max) throw invalid(field, `${field} must be a whole number between ${min} and ${max}`);
  return n;
}

export function number(value, { field = 'field', min = 0, max = 100_000_000, required = true } = {}) {
  if (value === undefined || value === null || value === '') {
    if (required) throw invalid(field, `${field} is required`);
    return undefined;
  }
  const n = Number(value);
  if (!Number.isFinite(n) || n < min || n > max) throw invalid(field, `${field} must be a number between ${min} and ${max}`);
  return n;
}

// Image addresses: Cloudinary / https links, or site paths such as /images/x.jpg
export function imageList(value, { field = 'images', min = 1, max = 8 } = {}) {
  if (!Array.isArray(value)) throw invalid(field, `${field} must be a list`);
  const seen = new Set();
  const out = [];
  for (const item of value) {
    if (typeof item !== 'string') throw invalid(field, `${field} must contain text links`);
    const url = item.trim();
    if (url.length > 600 || !(url.startsWith('https://') || url.startsWith('/images/'))) {
      throw invalid(field, `${field} contains an invalid image link`);
    }
    if (!seen.has(url)) {
      seen.add(url);
      out.push(url);
    }
  }
  if (out.length < min) throw invalid(field, `${field} needs at least ${min} image`);
  if (out.length > max) throw invalid(field, `${field} allows at most ${max} images`);
  return out;
}

export function imageUrl(value, field = 'image') {
  return imageList([value], { field, min: 1, max: 1 })[0];
}

export function phone(value, field = 'phone') {
  const text = str(value, { field, max: 30, required: true });
  const digits = text.replace(/[^\d+]/g, '');
  const count = digits.replace(/\D/g, '').length;
  if (count < 7 || count > 15 || !/^\+?\d+$/.test(digits)) throw invalid(field, 'Please enter a valid phone number');
  return digits;
}

export function escapeRegex(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export function objectId(req, res, next) {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return next(new AppError(400, 'INVALID_ID', 'Invalid id'));
  }
  next();
}

export function pageParams(query, { defaultLimit = 20, maxLimit = 100 } = {}) {
  const page = Math.max(1, parseInt(query.page, 10) || 1);
  const limit = Math.min(maxLimit, Math.max(1, parseInt(query.limit, 10) || defaultLimit));
  return { page, limit, skip: (page - 1) * limit };
}
