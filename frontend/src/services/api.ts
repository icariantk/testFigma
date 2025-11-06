import axios from 'axios';

const API_BASE_URL = '/api/v1';

const api = axios.create({
  baseURL: API_BASE_URL,
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth
export const register = async (email: string, password: string, name: string, username: string) => {
  const response = await api.post('/auth/register', { email, password, name, username });
  return response.data;
};

export const login = async (email: string, password: string) => {
  const response = await api.post('/auth/login', { email, password });
  return response.data;
};

// Users
export const getCurrentUser = async () => {
  const response = await api.get('/users/me');
  return response.data;
};

// Photos
export const getPhotos = async () => {
  const response = await api.get('/photos');
  return response.data;
};

export const searchPhotos = async (query: string) => {
  const response = await api.get(`/photos/search?q=${encodeURIComponent(query)}`);
  return response.data;
};

// Chats
export const getChats = async () => {
  const response = await api.get('/chats');
  return response.data;
};

export const getChatMessages = async (chatId: string) => {
  const response = await api.get(`/chats/${chatId}/messages`);
  return response.data;
};

export const sendChatMessage = async (chatId: string, content: string) => {
  const response = await api.post(`/chats/${chatId}/messages`, { content });
  return response.data;
};

