import express from 'express';
import dotenv from 'dotenv';
import daySelector from './src/router/router.js';
import connectDB from './src/config/dbConfig.js';

dotenv.config();

const app = express();
app.use(express.json());

connectDB();

app.use('/api/dayselector', daySelector);

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
