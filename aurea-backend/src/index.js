import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import dotenv from 'dotenv';
import pkg from '@prisma/client';
const { PrismaClient } = pkg;

dotenv.config();

const app = express();
const prisma = new PrismaClient();
const PORT = process.env.PORT || 4000;

// Middlewares
app.use(helmet());
app.use(cors());
app.use(morgan('dev'));
app.use(express.json());

// Main Route
app.get('/', (req, res) => {
  res.json({
    message: 'ÁUREA API - Arte, Inspiración y Propósito',
    status: 'High Vibration Active'
  });
});

// Products Routes
app.get('/api/products', async (req, res) => {
  try {
    const products = await prisma.product.findMany();
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: 'Error fetching products' });
  }
});

// Server Start
app.listen(PORT, () => {
  console.log(`✨ Server vibrating on port ${PORT}`);
});

export { app, prisma };
