const express = require("express");
const router = express.Router();
const { getDayWiseData } = require("../controllers/dayWiseController");

// GET /api/daywise?fromDate=2020-01-22&toDate=2020-07-27&page=1&limit=10
router.get("/", getDayWiseData);

module.exports = router;
