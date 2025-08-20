const UsaCountyModel = require("../models/usaCountyModel");

exports.getUsaCountyWise = async (req, res) => {
  try {
    const page  = req.query.page ? parseInt(req.query.page, 10) : 1;
    const limit = req.query.limit ? parseInt(req.query.limit, 10) : 10;

  
    const fromDate = req.query.from_date || null;
    const toDate   = req.query.to_date   || null;

    const data  = await UsaCountyModel.getData({ page, limit, fromDate, toDate });
    const total = await UsaCountyModel.getCount({ fromDate, toDate });

    res.json({
      success: true,
      page,
      limit,
      totalRecords: total,
      totalPages: Math.ceil(total / limit),
      data
    });
  } catch (err) {
    console.error("USA County Wise: ", err);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};
