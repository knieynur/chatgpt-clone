// backend/server.js
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import chatRoutes from './routes/chat.routes.js';
import { errorHandler } from './middleware/error-handling.js'; // Import your new middleware

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Pre-route middlewares
app.use(cors());
app.use(express.json());

// Main API Routes
app.use('/api/chat', chatRoutes);

// Post-route middleware: MUST be placed at the very bottom!
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`🚀 Server running dynamically on port ${PORT}`);
});