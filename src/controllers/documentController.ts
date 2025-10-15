import { Request, Response } from 'express';
import Document from '../models/documentModel'; // Sequelize model

/**
 * @desc    Get all documents
 * @route   GET /api/documents
 * @access  Public
 */
export const getAllDocuments = async (_req: Request, res: Response): Promise<void> => {
  try {
    const documents = await Document.findAll({
      order: [['upload_date', 'DESC']],
    });

    res.status(200).json({
      success: true,
      count: documents.length,
      data: documents,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching documents',
      error: error instanceof Error ? error.message : 'An unknown error occurred',
    });
  }
};

/**
 * @desc    Get a single document by its ID
 * @route   GET /api/documents/:id
 * @access  Public
 */
export const getDocumentById = async (req: Request, res: Response): Promise<void> => {
  try {
    const document = await Document.findByPk(req.params.id);

    if (!document) {
      res.status(404).json({
        success: false,
        message: 'Document not found',
      });
      return;
    }

    res.status(200).json({
      success: true,
      data: document,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching document',
      error: error instanceof Error ? error.message : 'An unknown error occurred',
    });
  }
};
