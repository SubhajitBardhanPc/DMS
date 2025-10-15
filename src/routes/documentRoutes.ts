import express, { Request, Response } from 'express';
import { getAllDocuments, getDocumentById } from '../controllers/documentController';

const router = express.Router();

router.get('/documents', (req: Request, res: Response) => {
  getAllDocuments(req, res);
});

router.get('/documents/:id', (req: Request, res: Response) => {
  getDocumentById(req, res);
});

export default router;
