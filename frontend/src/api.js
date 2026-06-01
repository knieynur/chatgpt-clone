import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api/chat';

export const fetchChatHistory = async () => {
  const response = await axios.get(`${API_BASE_URL}/conversations`);
  return response.data; // Array of past logs
};

export const sendNewMessage = async (userQuestion) => {
  const response = await axios.post(`${API_BASE_URL}/conversations`, {
    question: userQuestion
  });
  return response.data; // New single chat log entry object
};
