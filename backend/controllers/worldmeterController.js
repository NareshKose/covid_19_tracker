const Worldmeter = require('../models/worldmeterModel');

exports.getWorldmeterData = async (req, res) => {
  try {
    const { country, continent, whoRegion, startDate, endDate, page = 1, limit = 10 } = req.query;
    const filters = { country, continent, whoRegion, startDate, endDate };

    const data = await Worldmeter.getData(filters, page, limit);
    const total = await Worldmeter.countData(filters);

    res.json({
      page: parseInt(page),
      limit: parseInt(limit),
      total,
      totalPages: Math.ceil(total / limit),
      data
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};
