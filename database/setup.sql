-- HRMS Database Setup Script
-- This script sets up the complete HRMS database with sample data
-- Run this script to initialize the database for development/testing

-- Create database
CREATE DATABASE IF NOT EXISTS hrm_system CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE hrm_system;

-- Source the migration file
SOURCE 001_initial_schema.sql;

-- Source the seeds file
SOURCE 001_initial_data.sql;

-- Display setup completion message
SELECT 'HRMS Database setup completed successfully!' as message;
SELECT 'Database: hrm_system' as database_name;
SELECT 'Tables created: 20+' as tables_count;
SELECT 'Sample data inserted: Yes' as sample_data;
SELECT 'Ready for development!' as status;
