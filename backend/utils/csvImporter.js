const fs = require('fs');
const path = require('path');
const csv = require('csv-parser');
const db = require('../config/db');

async function importAllCSVs(folderPath) {
  const files = fs.readdirSync(folderPath).filter(file => file.endsWith('.csv'));

  for (const file of files) {
    const tableName = path.basename(file, '.csv').replace(/[^a-zA-Z0-9_]/g, '_');
    const filePath = path.join(folderPath, file);

    console.log(`Importing ${file} → Table: ${tableName}`);

    const headers = await new Promise((resolve, reject) => {
      fs.createReadStream(filePath)
        .pipe(csv())
        .on('headers', resolve)
        .on('error', reject);
    });

    const columnDefs = headers.map(h => `\`${h}\` TEXT`).join(', ');
    await db.promise().query(`CREATE TABLE IF NOT EXISTS \`${tableName}\` (id INT AUTO_INCREMENT PRIMARY KEY, ${columnDefs})`);

    await new Promise((resolve, reject) => {
      fs.createReadStream(filePath)
        .pipe(csv())
        .on('data', (row) => {
          const values = headers.map(h => row[h] || null);
          const placeholders = headers.map(() => '?').join(', ');
          const insertSQL = `INSERT INTO \`${tableName}\` (${headers.map(h => `\`${h}\``).join(', ')}) VALUES (${placeholders})`;
          db.query(insertSQL, values, (err) => {
            if (err) console.error(`Insert error in ${tableName}:`, err);
          });
        })
        .on('end', () => {
          console.log(` Finished importing ${file}`);
          resolve();
        })
        .on('error', reject);
    });
  }
}

module.exports = { importAllCSVs };
