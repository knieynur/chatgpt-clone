import express from 'express';
import { getConversations, createConversation } from '../controllers/chat.controller.js';

const router = express.Router();

router.get('/conversations', getConversations);
router.post('/conversations', createConversation);

export default router;