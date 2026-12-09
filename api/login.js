const { db, verifyPassword, signToken, json, fail, validEmail } = require('../server/lib');

module.exports = async (req, res) => {
  if (req.method !== 'POST') return json(res, 405, { error: 'Metoda niedozwolona' });
  try {
    const email = String((req.body && req.body.email) || '').trim().toLowerCase();
    const password = String((req.body && req.body.password) || '');
    if (!validEmail(email) || !password) return json(res, 400, { error: 'Podaj e-mail i hasło' });
    const client = await db().connect();
    try {
      const r = await client.query('select id, email, pass_hash from accounts where email = $1', [email]);
      if (!r.rows.length || !verifyPassword(password, r.rows[0].pass_hash)) {
        return json(res, 401, { error: 'Nieprawidłowy e-mail lub hasło' });
      }
      const row = r.rows[0];
      const token = signToken({ uid: row.id, email: row.email, exp: Date.now() + 30 * 86400000 });
      return json(res, 200, { token: token, email: row.email });
    } finally {
      client.release();
    }
  } catch (e) {
    return fail(res, e);
  }
};
