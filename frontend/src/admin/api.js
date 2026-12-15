import { apiRequest } from '../lib/api';

const TOKEN_KEY = 'adminToken';

export const getToken = () => {
  try {
    return localStorage.getItem(TOKEN_KEY) || '';
  } catch {
    return '';
  }
};

export const setToken = (token) => {
  try {
    localStorage.setItem(TOKEN_KEY, token);
  } catch {
    // storage unavailable: the session lasts until the page is closed
  }
};

export const clearToken = () => {
  try {
    localStorage.removeItem(TOKEN_KEY);
  } catch {
    // ignore
  }
};

export const adminApi = (path, options = {}) => apiRequest(path, { ...options, token: getToken() });

export async function uploadImage(file) {
  const form = new FormData();
  form.append('images', file);
  const result = await apiRequest('/api/upload', {
    method: 'POST',
    body: form,
    token: getToken(),
    timeout: 60000,
  });
  return result.urls[0];
}

export function removeUploadedImage(url) {
  return apiRequest('/api/upload', { method: 'DELETE', body: { url }, token: getToken() }).catch(() => {});
}

// Makes phone photos smaller before upload so they send quickly on mobile data.
export async function shrinkImage(file, maxSize = 1600, quality = 0.85) {
  if (!/^image\/(jpeg|png|webp)$/.test(file.type) || file.size < 400 * 1024) return file;
  try {
    const bitmap = await createImageBitmap(file);
    const scale = Math.min(1, maxSize / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(bitmap.width * scale);
    canvas.height = Math.round(bitmap.height * scale);
    const context = canvas.getContext('2d');
    context.fillStyle = '#ffffff';
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/jpeg', quality));
    if (!blob || blob.size >= file.size) return file;
    return new File([blob], `${file.name.replace(/\.\w+$/, '')}.jpg`, { type: 'image/jpeg' });
  } catch {
    return file;
  }
}
