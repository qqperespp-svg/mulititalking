const { json } = require('../server/lib');

module.exports = (req, res) => {
  json(res, 200, {
    ok: true,
    configured: !!(process.env.DATABASE_URL && process.env.TOKEN_SECRET)
  });
};
