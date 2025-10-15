import multer, { StorageEngine } from 'multer';

// Use in-memory storage for uploaded ZIP files
const storage: StorageEngine = multer.memoryStorage();

// Configure multer to handle a single file upload with field name 'file'
const upload = multer({ storage });

export default upload.single('file');
