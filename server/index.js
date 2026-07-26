const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const leadsRouter = require('./routes/leads');

dotenv.config();

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.use('/api/leads', leadsRouter);

app.get('/', (req, res) => {
  res.send('LeadDesk Mini API is running');
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
