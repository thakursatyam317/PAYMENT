import express from 'express';
import dotenv from 'dotenv';
import connectDB from './src/db/db.js';
import cors from 'cors';
import paymentRoutes from './src/routes/payment.js';

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json()); 
app.use(express.urlencoded({ extended: true }));

// ⭐ Routes should be after json middleware
app.use('/api/payments', paymentRoutes);

app.get('/', (req, res) => {
  res.send('API is running...');
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  connectDB();
});
