import express, { Request, Response } from 'express';
import cors from 'cors';
import documentRoutes from './routes/documentRoutes';
import path from 'path';
// import fs from 'fs';

const app = express();

//  CORS Configuration
app.use(cors({
  origin: 'http://localhost:4200',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'Accept'],
  credentials: true
}));

//  Body parser middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

//  SERVE STATIC FILES - CORRECT PATH
// Since you're in D:\Project\DMS\mini-dms-final and uploads is in the same folder
app.use('/uploads', express.static(path.join(process.cwd(), 'uploads')));

// Log the static file path for debugging
console.log('Static files path:', path.join(process.cwd(), 'uploads'));

//  API Routes
app.use('/api', documentRoutes);

//  Debug route to test file access
// app.get('/debug-uploads', (_req: Request, res: Response) => {
//   const uploadsPath = path.join(process.cwd(), 'uploads');
//   const files = fs.readdirSync(uploadsPath);
  
//   res.json({
//     uploadsPath,
//     files: files.map(file => {
//       const filePath = path.join(uploadsPath, file);
//       return {
//         name: file,
//         path: filePath,
//         exists: fs.existsSync(filePath),
//         isDirectory: fs.statSync(filePath).isDirectory()
//       };
//     })
//   });
// });

// //  Test PDF access route
// app.get('/test-pdf-access', (_req: Request, res: Response) => {
//   const landPolicyPath = path.join(process.cwd(), 'uploads', 'land_policy.pdf');
//   const waterPolicyPath = path.join(process.cwd(), 'uploads', 'water_policy.pdf');
  
//   res.json({
//     land_policy: {
//       path: landPolicyPath,
//       exists: fs.existsSync(landPolicyPath),
//       url: 'http://localhost:3000/uploads/land_policy.pdf'
//     },
//     water_policy: {
//       path: waterPolicyPath,
//       exists: fs.existsSync(waterPolicyPath),
//       url: 'http://localhost:3000/uploads/water_policy.pdf'
//     },
//     staticPath: path.join(process.cwd(), 'uploads')
//   });
// });

//  Health check route
// app.get('/health', (_req: Request, res: Response) => {
//   res.json({ 
//     status: 'OK', 
//     message: 'Server is running with CORS enabled',
//     timestamp: new Date().toISOString(),
//     staticFiles: 'PDF files served from /uploads',
//     workingDirectory: process.cwd()
//   });
// });

//  Home route
app.get('/', (_req: Request, res: Response) => {
  res.json({
    message: 'Mini DMS Backend is running!',
    endpoints: {
      // health: 'GET /health',
      // debugUploads: 'GET /debug-uploads',
      // testPdfAccess: 'GET /test-pdf-access',
      // testLandPolicy: 'GET /uploads/land_policy.pdf',
      // testWaterPolicy: 'GET /uploads/water_policy.pdf',
      getAllDocuments: 'GET /api/documents',
      getDocumentById: 'GET /api/documents/:id'
    },
  });
});

export default app;