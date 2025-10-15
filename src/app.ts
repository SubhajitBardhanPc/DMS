// import express, { Request, Response } from 'express';
// import documentRoutes from './routes/documentRoutes';

// const app = express();

// // ✅ Middleware
// app.use(express.json());

// // ✅ API Routes
// app.use('/api', documentRoutes);

// // ✅ Home Route
// app.get('/', (_req: Request, res: Response) => {
//   console.log('Home route accessed');
//   res.status(200).json({
//     message: 'Mini DMS Backend is running!',
//     endpoints: {
//       getAllDocuments: 'GET /api/documents',
//       getDocumentById: 'GET /api/documents/:id',
//     },
//   });
// });

// // ✅ 404 Handler
// app.use((_req: Request, res: Response) => {
//   res.status(404).json({
//     success: false,
//     message: 'Route not found',
//   });
// });

// export default app;
import express, { Request, Response } from 'express';
import cors from 'cors';
import documentRoutes from './routes/documentRoutes';

const app = express();

// ✅ CORS Configuration
app.use(cors({
  origin: 'http://localhost:4200',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'Accept'],
  credentials: true
}));

// ✅ Body parser middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ✅ API Routes
app.use('/api', documentRoutes);

// ✅ Health check route
app.get('/health', (_req: Request, res: Response) => {
  res.json({ 
    status: 'OK', 
    message: 'Server is running with CORS enabled',
    timestamp: new Date().toISOString()
  });
});

// ✅ Test CORS route
app.get('/test-cors', (_req: Request, res: Response) => {
  res.json({
    message: 'CORS test successful!',
    corsEnabled: true,
    allowedOrigin: 'http://localhost:4200'
  });
});

// ✅ Home route
app.get('/', (_req: Request, res: Response) => {
  res.json({
    message: 'Mini DMS Backend is running!',
    endpoints: {
      health: 'GET /health',
      testCors: 'GET /test-cors',
      getAllDocuments: 'GET /api/documents',
      getDocumentById: 'GET /api/documents/:id',
    },
  });
});

export default app;