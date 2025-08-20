const db = require('../config/db');

exports.getData = async (filters, page, limit) => {
  let { country, continent, whoRegion, startDate, endDate } = filters;

  console.log(country);
  let query = `SELECT * FROM worldometer_data WHERE 1=1`;
  let params = [];

  if (country) {
  query += ' AND `Country/Region` LIKE ?'; 
  params.push(`%${country}%`);
}
  if (continent) {
    query += ` AND Continent = ?`;
    params.push(continent);
  }
  if (whoRegion) {
  query += ' AND `WHO Region` = ?'; 
  params.push(whoRegion);
}


  params.push(parseInt(limit), (parseInt(page) - 1) * parseInt(limit));

  const [rows] = await db.query(query, params);
  console.log(rows)
  return rows;
};

exports.countData = async (filters) => {
  let { country, continent, whoRegion, startDate, endDate } = filters;

  let query = `SELECT COUNT(*) as total FROM worldometer_data WHERE 1=1`;
  let params = [];

 if (country) {
  query += ' AND `Country/Region` LIKE ?'; 
  params.push(`%${country}%`);
}
  if (continent) {
    query += ` AND Continent = ?`;
    params.push(continent);
  }
 if (whoRegion) {
  query += ' AND `WHO Region` = ?'; 
  params.push(whoRegion);
}
  

  const [rows] = await db.query(query, params);
  return rows[0].total;
};
