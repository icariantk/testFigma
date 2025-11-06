export interface User {
  id: string;
  email: string;
  password: string; // hashed
  name: string;
  username: string;
  avatar?: string;
  createdAt: Date;
}

export interface Photo {
  id: string;
  userId: string;
  imageUrl: string;
  caption?: string;
  likes: number;
  createdAt: Date;
}

export interface Chat {
  id: string;
  participants: string[]; // user IDs
  lastMessage?: Message;
  createdAt: Date;
  updatedAt: Date;
}

export interface Message {
  id: string;
  chatId: string;
  senderId: string;
  content: string;
  createdAt: Date;
}

export interface AuthRequest extends Request {
  userId?: string;
}

