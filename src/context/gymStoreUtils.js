import { createContext, useContext } from 'react';

export const GymContext = createContext(null);

export function useGym() {
  const ctx = useContext(GymContext);
  if (!ctx) throw new Error('useGym must be used within GymProvider');
  return ctx;
}

export function hashPassword(raw) {
  let h = 2166136261;
  const str = `kinetix_salt_${raw}`;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return `kx_${(h >>> 0).toString(16)}`;
}

export function createMockJwt(payload) {
  const header = btoa(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
  const body = btoa(
    JSON.stringify({
      ...payload,
      iat: Date.now(),
      exp: Date.now() + 1000 * 60 * 60 * 24,
    })
  );
  const sig = hashPassword(`${header}.${body}`);
  return `${header}.${body}.${sig}`;
}

export function decodeMockJwt(token) {
  try {
    if (!token) return null;
    const parts = token.split('.');
    if (parts.length !== 3) return null;
    const body = JSON.parse(atob(parts[1]));
    if (body.exp && body.exp < Date.now()) return null;
    return body;
  } catch {
    return null;
  }
}
