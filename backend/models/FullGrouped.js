const db = require("../config/db");

const DATE_EXPR = `COALESCE(
  STR_TO_DATE(Date, '%Y-%m-%d'),
  STR_TO_DATE(Date, '%m/%d/%y')
)`;

class FullGrouped {
  static async getData({ page, limit, fromDate, toDate, country, whoRegion }) {
    let query = `
      SELECT 
        Date,
        \`Country/Region\`,
        Confirmed,
        Deaths,
        Recovered,
        Active,
        \`New cases\`,
        \`New deaths\`,
        \`New recovered\`,
        \`WHO Region\`
      FROM full_grouped
    `;

    const params = [];
    const conditions = [];

    if (fromDate && toDate) {
      conditions.push(`${DATE_EXPR} BETWEEN ? AND ?`);
      params.push(fromDate, toDate);
    }

    if (country) {
      conditions.push("`Country/Region` = ?");
      params.push(country);
    }

    if (whoRegion) {
      conditions.push("`WHO Region` = ?");
      params.push(whoRegion);
    }

    if (conditions.length > 0) {
      query += " WHERE " + conditions.join(" AND ");
    }

    const offset = (page - 1) * limit;
    query += ` ORDER BY ${DATE_EXPR} ASC LIMIT ${Number(limit)} OFFSET ${Number(offset)}`;

    const [rows] = await db.execute(query, params);
    return rows;
  }

  static async getCount({ fromDate, toDate, country, whoRegion }) {
    let query = `SELECT COUNT(*) as total FROM full_grouped`;
    const params = [];
    const conditions = [];

    if (fromDate && toDate) {
      conditions.push(`${DATE_EXPR} BETWEEN ? AND ?`);
      params.push(fromDate, toDate);
    }

    if (country) {
      conditions.push("`Country/Region` = ?");
      params.push(country);
    }

    if (whoRegion) {
      conditions.push("`WHO Region` = ?");
      params.push(whoRegion);
    }

    if (conditions.length > 0) {
      query += " WHERE " + conditions.join(" AND ");
    }

    const [rows] = await db.execute(query, params);
    return rows[0].total;
  }
}

module.exports = FullGrouped;
