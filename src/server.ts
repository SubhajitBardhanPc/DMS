import app from './app';
import { testConnection } from './config/database';

const PORT: number = parseInt(process.env.PORT || '3000', 10);

// Test database connection
testConnection();

// Start the server
app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
  console.log(`📊 Database: ${process.env.DB_NAME}`);
  console.log(`📍 Test URL: http://localhost:${PORT}/`);
  console.log(`📍 API URL: http://localhost:${PORT}/api/documents`);
  console.log(`✅ CORS enabled for: http://localhost:4200`);
});