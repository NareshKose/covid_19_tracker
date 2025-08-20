const express = require('express');
const router = express.Router();
const { getRecords } = require('../controllers/countryWiseController');

router.get('/country', getRecords);

module.exports = router;
