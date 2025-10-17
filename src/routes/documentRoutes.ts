import { Router } from 'express';
import {
  getAllDocuments,
  getDocumentById,
  uploadDocuments
} from '../controllers/documentController';
import uploadMiddleware from '../middlewares/uploadMiddleware';

const router = Router();

//  Fetch all documents
router.get('/documents', getAllDocuments);

//  Fetch document by ID
router.get('/documents/:id', getDocumentById);

//  Upload ZIP -> (CSV + PDFs)
router.post('/documents/upload', uploadMiddleware, uploadDocuments);

export default router;
