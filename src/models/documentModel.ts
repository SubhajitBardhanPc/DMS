import { Model, DataTypes, Optional } from 'sequelize';
import { sequelize } from '../config/database'; // Assuming database.ts exports sequelize

// 1. Define the attributes for the Document model
interface DocumentAttributes {
  id: number;
  title: string;
  description: string | null;
  tag1: string;
  tag2: string;
  tag3: string;
  upload_date: Date | null;
  pdf_file: string;
}

// 2. Define creation attributes (some fields are optional on creation)
// 'id' is optional because it's auto-incrementing.
// 'description' and 'upload_date' can be null.
interface DocumentCreationAttributes extends Optional<DocumentAttributes, 'id' | 'description' | 'upload_date'> {}

// 3. Define the class-based model
class Document extends Model<DocumentAttributes, DocumentCreationAttributes> implements DocumentAttributes {
  public id!: number;
  public title!: string;
  public description!: string | null;
  public tag1!: string;
  public tag2!: string;
  public tag3!: string;
  public upload_date!: Date | null;
  public pdf_file!: string;
}

// 4. Initialize the model with its schema and options
Document.init(
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    title: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true, // Explicitly set based on your JS code
    },
    tag1: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    tag2: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    tag3: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    upload_date: {
      type: DataTypes.DATE,
      allowNull: true, // Explicitly set
    },
    pdf_file: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
  },
  {
    sequelize, // Pass the connection instance
    tableName: 'documents',
    timestamps: false, // Don't create createdAt and updatedAt fields
  }
);

export default Document;