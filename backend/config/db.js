import mysql from 'mysql2/promise';
import dotenv from 'dotenv';

dotenv.config();

const requiredVars = ['DB_HOST', 'DB_USER', 'DB_NAME'];
const missingVars = requiredVars.filter((name) => !process.env[name]);
if (missingVars.length) {
  throw new Error(`Missing required database environment variables: ${missingVars.join(', ')}`);
}

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD ?? '',
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

export const initializeDatabase = async () => {
  try {
    await pool.query('SELECT 1');
    console.log('✅ Database connection successful.');
  } catch (error) {
    console.error('Database initialization error:', error.message);
    throw error;
  }
};

export default pool;
