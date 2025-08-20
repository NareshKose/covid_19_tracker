const express = require("express");
const router = express.Router();
const fullGroupedController = require("../controllers/fullGroupedController");

router.get("/", fullGroupedController.getData);

module.exports = router;
