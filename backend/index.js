const express = require('express');
require('dotenv').config();
const cors = require('cors');
const importRoutes = require('./routes/importRoutes');
const countryWiseRoutes = require('./routes/countryWiseRoutes');
const completeCovidRoutes = require('./routes/completeCovidRoutes');
const worldmeterRoutes = require('./routes/worldmeterRoutes');

const dayWiseRoutes = require("./routes/dayWiseRoutes");
const usaCountyRoutes = require("./routes/usaCountyRoutes");
const fullGroupedRoutes = require("./routes/fullGroupedRoutes");
const app = express();

app.use(cors({ origin: "http://localhost:4200" })); 
// app.use('/api', importRoutes);

app.use('/api/records', countryWiseRoutes);
// app.use('/api/completerecord' , completeCovidRoutes);
app.use('/api', worldmeterRoutes);
app.use("/api/usa-county-wise", usaCountyRoutes);

app.use("/api/daywise", dayWiseRoutes);

app.use("/api/full-grouped", fullGroupedRoutes);
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(` Server running on http://localhost:${PORT}`);
});
