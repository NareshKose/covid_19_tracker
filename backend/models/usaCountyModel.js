const db = require("../config/db");

const DATE_EXPR = `COALESCE(
  STR_TO_DATE(Date, '%Y-%m-%d'),
  STR_TO_DATE(Date, '%m/%d/%y')
)`;

class UsaCountyModel {
  static async getData({ page, limit, fromDate, toDate }) {
    let query =
      `SELECT UID, iso2,iso3 , code3 , Admin2, Province_State, Country_Region, Lat, Long_, Combined_Key, Date, Confirmed, Deaths
       FROM usa_county_wise`;
    const params = [];

    if (fromDate && toDate) {
      query += ` WHERE ${DATE_EXPR} BETWEEN ? AND ?`;
      params.push(fromDate, toDate);
    }

    const offset = (page - 1) * limit;
    query += ` ORDER BY ${DATE_EXPR} ASC LIMIT ${Number(limit)} OFFSET ${Number(offset)}`;

    const [rows] = await db.execute(query, params);
    return rows;
  }

  static async getCount({ fromDate, toDate }) {
    let query = `SELECT COUNT(*) as total FROM usa_county_wise`;
    const params = [];

    if (fromDate && toDate) {
      query += ` WHERE ${DATE_EXPR} BETWEEN ? AND ?`;
      params.push(fromDate, toDate);
    }

    const [rows] = await db.execute(query, params);
    return rows[0].total;
  }
}

module.exports = UsaCountyModel;
