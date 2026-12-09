/* Wspólna logika backendu: połączenie z Neon (Postgres), hasła, tokeny. */
const crypto = require('crypto');
const { Pool } = require('pg');

let pool = null;

function notConfigured() {
  const e = new Error('Chmura nie jest skonfigurowana');
  e.code = 'NOT_CONFIGURED';
  return e;
}

function db() {
  if (!process.env.DATABASE_URL) throw notConfigured();
  if (!pool) {
    pool = new Pool({
      connectionString: process.env.DATABASE_URL,
      max: 1,
      ssl: { rejectUnauthorized: false }
    });
  }
  return pool;
}

/* hasło: scrypt + losowa sól (format: sól:hash) */
function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(String(password), salt, 64).toString('hex');
  return salt + ':' + hash;
}
function verifyPassword(password, stored) {
  const parts = String(stored || '').split(':');
  if (parts.length !== 2 || !parts[0] || !parts[1]) return false;
  const calc = crypto.scryptSync(String(password), parts[0], 64);
  const orig = Buffer.from(parts[1], 'hex');
  return calc.length === orig.length && crypto.timingSafeEqual(calc, orig);
}

/* token: HMAC-SHA256, ważny 30 dni */
function signToken(payload) {
  if (!process.env.TOKEN_SECRET) throw notConfigured();
  const body = Buffer.from(JSON.stringify(payload)).toString('base64url');
  const sig = crypto.createHmac('sha256', process.env.TOKEN_SECRET).update(body).digest('base64url');
  return 'v1.' + body + '.' + sig;
}
function verifyToken(token) {
  const secret = process.env.TOKEN_SECRET;
  if (!secret || !token) return null;
  const parts = String(token).split('.');
  if (parts.length !== 3 || parts[0] !== 'v1') return null;
  const expect = crypto.createHmac('sha256', secret).update(parts[1]).digest('base64url');
  const a = Buffer.from(parts[2]);
  const b = Buffer.from(expect);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
  let payload;
  try { payload = JSON.parse(Buffer.from(parts[1], 'base64url').toString('utf8')); } catch (e) { return null; }
  if (!payload || !payload.uid || typeof payload.exp !== 'number' || Date.now() > payload.exp) return null;
  return payload;
}
function authUser(req) {
  const m = /^Bearer\s+(.+)$/i.exec(String(req.headers.authorization || ''));
  return m ? verifyToken(m[1]) : null;
}

function json(res, status, obj) {
  res.status(status).setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(obj));
}
function fail(res, e) {
  if (e && e.code === 'NOT_CONFIGURED') return json(res, 503, { error: 'Chmura nie jest skonfigurowana' });
  console.error('api:', e);
  return json(res, 500, { error: 'Błąd serwera' });
}
function validEmail(email) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email); }

module.exports = { db, hashPassword, verifyPassword, signToken, verifyToken, authUser, json, fail, validEmail };
