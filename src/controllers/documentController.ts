import { Request, Response } from 'express';
import Document from '../models/documentModel';
import * as unzipper from 'unzipper';
import csvParser from 'csv-parser';
import fs from 'fs-extra';
import path from 'path';

type MetadataRow = {
  Title: string;
  Description: string;
  Tag1: string;
  Tag2: string;
  Tag3: string;
  UploadDate: string;
  PDFFilename: string;
};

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

/**
 * @desc    Upload ZIP containing CSV metadata and PDFs
 * @route   POST /api/documents/upload
 * @access  Public
 */
export const uploadDocuments = async (req: Request, res: Response): Promise<void> => {
  try {
    const zipBuffer = req.file?.buffer;
    if (!zipBuffer) {
      res.status(400).json({ success: false, message: 'No file uploaded' });
      return;
    }

    const tempDir = path.join(__dirname, '../../uploads/temp');
    await fs.ensureDir(tempDir);

    const extractedFiles: Record<string, Buffer> = {};
    const metadataRows: MetadataRow[] = [];

    const directory = await unzipper.Open.buffer(zipBuffer);

    for (const file of directory.files) {
      const fileName = path.basename(file.path);
      const content = await file.buffer();
      extractedFiles[fileName] = content;

      if (fileName.endsWith('.csv')) {
        const csvPath = path.join(tempDir, fileName);
        await fs.writeFile(csvPath, content);

        await new Promise<void>((resolve, reject) => {
          fs.createReadStream(csvPath)
            .pipe(csvParser())
            .on('data', (row: any) => {
              metadataRows.push({
                Title: row['Title'],
                Description: row['Description'],
                Tag1: row['Tag1'],
                Tag2: row['Tag2'],
                Tag3: row['Tag3'],
                UploadDate: row['Upload Date'],
                PDFFilename: row['PDF Filename'],
              });
            })
            .on('end', () => resolve())
            .on('error', (err) => reject(err));
        });
      }
    }

    for (const meta of metadataRows) {
      const pdfName = meta.PDFFilename;
      const pdfBuffer = extractedFiles[pdfName];

      if (!pdfBuffer) continue;

      const pdfPath = path.join('uploads', pdfName);
      await fs.writeFile(pdfPath, pdfBuffer);

      // const parsedDate = new Date(meta.UploadDate);
      // const isValidDate = !isNaN(parsedDate.getTime());
      
      const parsedDate = new Date(meta.UploadDate);
      const isValidDate = !isNaN(parsedDate.getTime());
      const finalDate = isValidDate ? parsedDate : new Date();
      await Document.create({
        title: meta.Title,
        description: meta.Description,
        upload_date: finalDate,
        pdf_file: pdfName,
        tag1: meta.Tag1,
        tag2: meta.Tag2,
        tag3: meta.Tag3,
      });
    }

    res.status(200).json({ success: true, message: 'Upload successful' });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error uploading documents',
      error: error instanceof Error ? error.message : 'An unknown error occurred',
    });
  }
};
