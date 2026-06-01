// backend/controllers/chat.controller.js
import pool from '../config/db.js';
import { generateAIResponse } from '../utils/ai.js';

// ✅ CORRECT: GET /api/chat/conversations
export const getConversations = async (req, res, next) => {
  try {
    // A GET request only reads from the DB. It does NOT look at req.body!
    const [rows] = await pool.query('SELECT * FROM conversations ORDER BY created_at ASC');
    return res.status(200).json(rows);
  } catch (error) {
    next(error); 
  }
};

// ✅ CORRECT: POST /api/chat/conversations
export const createConversation = async (req, res, next) => {
  try {
    // A POST request expects incoming data from req.body
    const { question } = req.body;

    // Validation Check to prevent undefined crashes
    if (!req.body || !question || question.trim() === "") {
      const validationError = new Error("The 'question' field is required and cannot be blank.");
      validationError.statusCode = 400;
      validationError.name = "ValidationError";
      return next(validationError);
    }

    const aiAnswer = await generateAIResponse(question);

    const [result] = await pool.query(
      'INSERT INTO conversations (user_message, ai_response) VALUES (?, ?)',
      [question, aiAnswer]
    );

    return res.status(201).json({
      success: true,
      id: result.insertId,
      user_message: question,
      ai_response: aiAnswer,
      created_at: new Date()
    });
  } catch (error) {
    next(error);
  }
};