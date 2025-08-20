const express = require('express');
const router = express.Router();
const worldmeterController = require('../controllers/worldmeterController');

router.get('/worldmeter', worldmeterController.getWorldmeterData);

module.exports = router;
