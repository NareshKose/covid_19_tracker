const express = require("express");
const router = express.Router();
const ctrl = require("../controllers/usaCountyController");

// GET /api/usa-county-wise?page=1&limit=10
// GET /api/usa-county-wise?from_date=2020-01-22&to_date=2020-07-27&page=1&limit=10
router.get("/", ctrl.getUsaCountyWise);

module.exports = router;
