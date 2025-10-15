import { Sequelize } from 'sequelize';
import dotenv from 'dotenv';

// Initialize environment variables
dotenv.config();

// Create a new Sequelize instance
const sequelize = new Sequelize(
  process.env.DB_NAME || 'mini_DMS',
  process.env.DB_USER || 'postgres',
  process.env.DB_PASSWORD || '7864',
  {
    host: process.env.DB_HOST || 'localhost',
    // Ensure the port is a number
    port: parseInt(process.env.DB_PORT || '5432', 10),
    dialect: 'postgres',
    logging: false, // Set to console.log to see SQL queries
  }
);

/**
 * Tests the database connection.
 */
const testConnection = async (): Promise<void> => {
  try {
    await sequelize.authenticate();
    console.log('✅ PostgreSQL connection has been established successfully.');
  } catch (error) {
    // Type-safe error handling
    if (error instanceof Error) {
      console.error('❌ Unable to connect to the PostgreSQL database:', error.message);
    } else {
      console.error('❌ An unknown error occurred while connecting to the database.', error);
    }
  }
};

// Export the instance and the test function
export { sequelize, testConnection };