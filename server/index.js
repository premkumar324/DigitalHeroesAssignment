const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const mongoose = require('mongoose');
const leadsRouter = require('./routes/leads');
const authRouter = require('./routes/auth');

dotenv.config();

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Connect to MongoDB using Mongoose
mongoose.connect(process.env.DATABASE_URL)
  .then(() => console.log('Connected to MongoDB via Mongoose'))
  .catch((err) => console.error('MongoDB connection error:', err));

app.use('/api/leads', leadsRouter);
app.use('/api/auth', authRouter);

app.get('/', (req, res) => {
  res.send('LeadDesk Mini API is running (Mongoose Edition)');
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
