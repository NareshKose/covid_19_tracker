const covidModel = require('../models/covidModel');

exports.getByProvince = (req, res) => {
  const { province, page = 1, limit = 50 } = req.query;
  if (!province) return res.status(400).json({ error: 'Province/State is required' });

  const tableName = 'covid_19_clean_complete';
  const columns = '*'; 
  const whereClause = 'WHERE 1=1 AND `Province/State` = ?';
  const params = [province];

  covidModel.getPaginatedData(tableName, columns, whereClause, params, page, limit, (err, data) => {
    if (err) return res.status(500).json({ error: 'Database error' });
    res.json(data);
  });
};

exports.getByCountry = (req, res) => {
  const { country, page = 1, limit = 50 } = req.query;
  if (!country) return res.status(400).json({ error: 'Country/Region is required' });

  const tableName = 'covid_19_clean_complete';
  const columns = '*';
  const whereClause = 'WHERE 1=1 AND `Country/Region` LIKE ?';
  const params = [`%${country}%`];

  covidModel.getPaginatedData(tableName, columns, whereClause, params, page, limit, (err, data) => {
    if (err) return res.status(500).json({ error: 'Database error' });
    res.json(data);
  });
};

exports.getByDateRange = (req, res) => {
  const { fromDate, toDate, page = 1, limit = 50 } = req.query;
  if (!fromDate || !toDate) return res.status(400).json({ error: 'fromDate and toDate are required' });

  const tableName = 'covid_19_clean_complete';
  const columns = '*';
  const whereClause = 'WHERE 1=1 AND `Date` BETWEEN ? AND ?';
  const params = [fromDate, toDate];

  covidModel.getPaginatedData(tableName, columns, whereClause, params, page, limit, (err, data) => {
    if (err) return res.status(500).json({ error: 'Database error' });
    res.json(data);
  });
};

exports.getByWhoRegion = (req, res) => {
  const { whoRegion, page = 1, limit = 50 } = req.query;
  if (!whoRegion) return res.status(400).json({ error: 'WHO Region is required' });

  const tableName = 'covid_19_clean_complete';
  const columns = '*';
  const whereClause = 'WHERE 1=1 AND `WHO Region` = ?';
  const params = [whoRegion];

  covidModel.getPaginatedData(tableName, columns, whereClause, params, page, limit, (err, data) => {
    if (err) return res.status(500).json({ error: 'Database error' });
    res.json(data);
  });
};

exports.getAllData = (req, res) => {
  const { page = 1, limit = 50 } = req.query;

  const tableName = 'covid_19_clean_complete';
  const columns = '*';
  const whereClause = 'WHERE 1=1';
  const params = [];

  covidModel.getPaginatedData(tableName, columns, whereClause, params, page, limit, (err, data) => {
    if (err) return res.status(500).json({ error: 'Database error' });
    res.json(data);
  });
};