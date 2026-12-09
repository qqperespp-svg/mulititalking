const { db, authUser, json, fail } = require('../server/lib');

function isoWeekUtc() {
  const t = new Date();
  const d = new Date(Date.UTC(t.getUTCFullYear(), t.getUTCMonth(), t.getUTCDate()));
  const day = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - day);
  const yStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  const wk = Math.ceil(((d - yStart) / 86400000 + 1) / 7);
  return d.getUTCFullYear() + '-W' + String(wk).padStart(2, '0');
}

module.exports = async (req, res) => {
  try {
    const user = authUser(req);
    if (!user) return json(res, 401, { error: 'Zaloguj się ponownie' });
    if (req.method !== 'GET') return json(res, 405, { error: 'Metoda niedozwolona' });

    const q = req.query || {};
    const week = typeof q.week === 'string' && /^\d{4}-W\d{2}$/.test(q.week) ? q.week : isoWeekUtc();

    const client = await db().connect();
    try {
      const r = await client.query(
        'select a.email, s.xp from stats s join accounts a on a.id = s.account_id ' +
        'where s.week = $1 order by s.xp desc, s.updated_at asc limit 100',
        [week]
      );
      const rows = r.rows;
      const meIdx = rows.findIndex(x => x.email === user.email);
      return json(res, 200, {
        week,
        rows: rows.slice(0, 10),
        me: meIdx >= 0 ? { email: rows[meIdx].email, xp: rows[meIdx].xp, rank: meIdx + 1 } : null
      });
    } finally {
      client.release();
    }
  } catch (e) {
    return fail(res, e);
  }
};
