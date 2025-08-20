const db = require('../config/db');

exports.getPaginatedData = (tableName, columns, whereClause, params, page, limit, callback) => {
  const offset = (page - 1) * limit;
  const paginatedQuery = `SELECT ${columns} FROM  covid_19_clean_complete ${whereClause} LIMIT ? OFFSET ?`;
  const paginatedParams = [...params, parseInt(limit), offset];

  console.log('Executing query:', paginatedQuery, paginatedParams); 

  db.query(paginatedQuery, paginatedParams, (err, results) => {
    if (err) {
      console.error('Database query error:', err);
      return callback(err, null);
    }


    const countQuery = `SELECT COUNT(*) as total FROM ${tableName} ${whereClause}`;
    db.query(countQuery, params, (err, countResult) => {
      if (err) {
        console.error('Count query error:', err);
        return callback(err, null);
      }

      const total = countResult[0].total;
      callback(null, {
        data: results,
        total,
        totalPages: Math.ceil(total / limit),
        currentPage: parseInt(page)
      });
    });
  });
};