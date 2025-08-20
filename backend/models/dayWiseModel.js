const db = require("../config/db");

class DayWiseModel {
  static async getData({ page, limit, fromDate, toDate }) {
    let query = "SELECT * FROM day_wise";
    let params = [];


    if (fromDate && toDate) {
      query += " WHERE Date BETWEEN ? AND ?";
      params.push(fromDate, toDate);
    }

 
    const offset = (page - 1) * limit;
    query += ` ORDER BY Date ASC LIMIT ${Number(limit)} OFFSET ${Number(offset)}`;

    const [rows] = await db.execute(query, params);
    return rows;
  }

  static async getCount({ fromDate, toDate }) {
    let query = "SELECT COUNT(*) as total FROM day_wise";
    let params = [];

    if (fromDate && toDate) {
      query += " WHERE Date BETWEEN ? AND ?";
      params.push(fromDate, toDate);
    }

    const [rows] = await db.execute(query, params);
    return rows[0].total;
  }
}

module.exports = DayWiseModel;
