const { db, authUser, json, fail } = require('../server/lib');

module.exports = async (req, res) => {
  try {
    const user = authUser(req);
    if (!user) return json(res, 401, { error: 'Zaloguj się ponownie' });

    if (req.method === 'GET') {
      const client = await db().connect();
      try {
        const r = await client.query('select data, updated_at from progress where account_id = $1', [user.uid]);
        if (!r.rows.length) return json(res, 404, { error: 'Brak zapisanego postępu' });
        return json(res, 200, { data: r.rows[0].data, updated_at: r.rows[0].updated_at });
      } finally {
        client.release();
      }
    }

    if (req.method === 'PUT' || req.method === 'POST') {
      const data = req.body && req.body.data;
      if (!data || typeof data !== 'object' || Array.isArray(data)) {
        return json(res, 400, { error: 'Brak danych postępu' });
      }
      const client = await db().connect();
      try {
        const r = await client.query(
          'insert into progress(account_id, data, updated_at) values($1, $2, now()) ' +
          'on conflict (account_id) do update set data = excluded.data, updated_at = now() ' +
          'returning updated_at',
          [user.uid, JSON.stringify(data)]
        );
        /* ranking tygodnia: tygodniowy XP (gdy tydzień ten sam — max, bo urządzenia
           mogą mieć różne narastające wartości; nowy tydzień — nadpisz zerem) */
        const week = req.body && typeof req.body.week === 'string' ? req.body.week : null;
        const weekXp = req.body && Number.isFinite(req.body.weekXp) ? Math.max(0, Math.floor(req.body.weekXp)) : null;
        if (week && weekXp !== null && /^\d{4}-W\d{2}$/.test(week)) {
          await client.query(
            'insert into stats(account_id, week, xp, updated_at) values($1, $2, $3, now()) ' +
            'on conflict (account_id) do update set ' +
            'week = excluded.week, ' +
            'xp = case when stats.week = excluded.week then greatest(stats.xp, excluded.xp) else excluded.xp end, ' +
            'updated_at = now()',
            [user.uid, week, weekXp]
          );
        }
        return json(res, 200, { ok: true, updated_at: r.rows[0].updated_at });
      } finally {
        client.release();
      }
    }

    return json(res, 405, { error: 'Metoda niedozwolona' });
  } catch (e) {
    return fail(res, e);
  }
};
