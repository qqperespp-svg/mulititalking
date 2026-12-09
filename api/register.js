const { db, hashPassword, signToken, json, fail, validEmail } = require('../server/lib');

module.exports = async (req, res) => {
  if (req.method !== 'POST') return json(res, 405, { error: 'Metoda niedozwolona' });
  try {
    const email = String((req.body && req.body.email) || '').trim().toLowerCase();
    const password = String((req.body && req.body.password) || '');
    if (!validEmail(email)) return json(res, 400, { error: 'Podaj poprawny adres e-mail' });
    if (password.length < 6) return json(res, 400, { error: 'Hasło musi mieć co najmniej 6 znaków' });
    const client = await db().connect();
    try {
      const r = await client.query(
        'insert into accounts(email, pass_hash) values($1, $2) on conflict (email) do nothing returning id, email',
        [email, hashPassword(password)]
      );
      if (!r.rows.length) return json(res, 409, { error: 'Konto z takim e-mailem już istnieje' });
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
