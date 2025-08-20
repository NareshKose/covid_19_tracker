const db = require('../config/db');

exports.getRecords = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const offset = (page - 1) * limit;

  
    const [rows] = await db.query("SELECT * FROM country_wise_latest LIMIT ? OFFSET ?", [limit, offset]);

    const [[{ count }]] = await db.query(
      "SELECT COUNT(*) as count FROM country_wise_latest"
    );

    res.json({
      data: rows,
      total: count,
      page,
      totalPages: Math.ceil(count / limit),
    });
  } catch (err) {
    console.error("Error fetching records:", err);
    res.status(500).json({ message: "Internal server error" });
  }
};
