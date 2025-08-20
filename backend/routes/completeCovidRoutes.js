
const express = require('express');
const router = express.Router();
const db = require('../config/db');

router.get('/all', (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 50;
  const offset = (page - 1) * limit;

  db.query(
    'SELECT `Province/State`, `Country/Region`, `Lat`, `Long`, `Date`, `Confirmed`, `Deaths`, `Recovered`, `Active`, `WHO Region` FROM covid_19_clean_complete LIMIT ? OFFSET ?',
    [limit, offset],
    (err, results) => {
      if (err) return res.status(500).json({ error: err.message });
      db.query('SELECT COUNT(*) as total FROM covid_19_clean_complete', (err, count) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({
          data: results,
          total: count[0].total,
          totalPages: Math.ceil(count[0].total / limit),
          currentPage: page
        });
      });
    }
  );
});

module.exports = router;