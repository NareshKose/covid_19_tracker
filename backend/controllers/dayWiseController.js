const dayWiseModel = require("../models/dayWiseModel");

exports.getDayWiseData = async (req, res) => {
  try {
    const page = req.query.page ? parseInt(req.query.page, 10) : 1;
    const limit = req.query.limit ? parseInt(req.query.limit, 10) : 10;
    const fromDate = req.query.from_date || null;
    const toDate = req.query.to_date || null;

   
    const data = await dayWiseModel.getData({ page, limit, fromDate, toDate });
    const total = await dayWiseModel.getCount({ fromDate, toDate });

    res.json({
      success: true,
      page,
      limit,
      totalRecords: total,
      totalPages: Math.ceil(total / limit),
      data,
    });
  } catch (error) {
    console.error("Error fetching data:", error);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};
