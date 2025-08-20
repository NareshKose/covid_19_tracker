const { importAllCSVs } = require('../utils/csvImporter');
const path = require('path');

exports.importData = async (req, res) => {
  try {
    const folderPath = path.join(__dirname, '../../covid_csv');
    await importAllCSVs(folderPath);
    res.status(200).send('All CSV files imported successfully');
  } catch (err) {
    console.error(err);
    res.status(500).send(' Error importing CSV files');
  }
};
