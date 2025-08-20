
const FullGrouped = require("../models/FullGrouped");

exports.getData = async (req, res) => {
  try {
    const page = req.query.page ? parseInt(req.query.page, 10) : 1;
    const limit = req.query.limit ? parseInt(req.query.limit, 10) : 10;

    
    const fromDate = req.query.startDate || null;
    const toDate = req.query.endDate || null;
    const country = req.query.country_region || null;
    const whoRegion = req.query.who_region || null;

    
    const data = await FullGrouped.getData({
      page,
      limit,
      fromDate,
      toDate,
      country,
      whoRegion,
    });

   
    const total = await FullGrouped.getCount({
      fromDate,
      toDate,
      country,
      whoRegion,
    });

    res.json({
      success: true,
      data: data,
      pagination: {
        currentPage: page,
        totalPages: Math.ceil(total / limit),
        totalRecords: total,
      },
    });
  } catch (err) {
    console.error("FullGrouped Controller Error: ", err);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};
