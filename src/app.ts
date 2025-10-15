import express, { Request, Response } from 'express';
import documentRoutes from './routes/documentRoutes';

const app = express();

// ✅ Middleware
app.use(express.json());

// ✅ API Routes
app.use('/api', documentRoutes);

// ✅ Home Route
app.get('/', (_req: Request, res: Response) => {
  console.log('Home route accessed');
  res.status(200).json({
    message: 'Mini DMS Backend is running!',
    endpoints: {
      getAllDocuments: 'GET /api/documents',
      getDocumentById: 'GET /api/documents/:id',
    },
  });
});

// ✅ 404 Handler
app.use((_req: Request, res: Response) => {
  res.status(404).json({
    success: false,
    message: 'Route not found',
  });
});

export default app;
