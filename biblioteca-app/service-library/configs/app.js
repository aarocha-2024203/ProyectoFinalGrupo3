import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import { connectDB } from './db.js';
import bookRoutes       from '../src/books/book.routes.js';
import categoryRoutes   from '../src/categories/category.routes.js';
import authorRoutes     from '../src/authors/author.routes.js';
import loanRoutes       from '../src/loans/loan.routes.js';
import returnRoutes     from '../src/returns/return.routes.js';
import reservationRoutes from '../src/reservations/reservation.routes.js';
import fineRoutes       from '../src/fines/fine.routes.js';

export const initServer = async () => {
  const app = express();
  const PORT = process.env.PORT || 3002;

  app.use(cors());
  app.use(express.json());
  app.use(morgan('dev'));

  await connectDB();

  app.use('/api/v1/books',        bookRoutes);
  app.use('/api/v1/categories',   categoryRoutes);
  app.use('/api/v1/authors',      authorRoutes);
  app.use('/api/v1/loans',        loanRoutes);
  app.use('/api/v1/returns',      returnRoutes);
  app.use('/api/v1/reservations', reservationRoutes);
  app.use('/api/v1/fines',        fineRoutes);

  app.get('/api/v1/health', (req, res) => res.json({ status: 'ok', service: 'library', port: PORT }));

  app.listen(PORT, () => console.log(`✅ service-library corriendo en puerto ${PORT}`));
};
