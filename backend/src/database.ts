import { User, Photo, Chat, Message } from './types';
import { v4 as uuidv4 } from 'uuid';
import bcrypt from 'bcrypt';

// In-memory database
class Database {
  private users: Map<string, User> = new Map();
  private photos: Map<string, Photo> = new Map();
  private chats: Map<string, Chat> = new Map();
  private messages: Map<string, Message> = new Map();

  // User methods
  createUser(email: string, password: string, name: string, username: string): User {
    const id = uuidv4();
    const hashedPassword = bcrypt.hashSync(password, 10);
    const user: User = {
      id,
      email,
      password: hashedPassword,
      name,
      username,
      createdAt: new Date(),
    };
    this.users.set(id, user);
    return user;
  }

  getUserByEmail(email: string): User | undefined {
    return Array.from(this.users.values()).find(u => u.email === email);
  }

  getUserById(id: string): User | undefined {
    return this.users.get(id);
  }

  getAllUsers(): User[] {
    return Array.from(this.users.values());
  }

  // Photo methods
  createPhoto(userId: string, imageUrl: string, caption?: string): Photo {
    const id = uuidv4();
    const photo: Photo = {
      id,
      userId,
      imageUrl,
      caption,
      likes: 0,
      createdAt: new Date(),
    };
    this.photos.set(id, photo);
    return photo;
  }

  getAllPhotos(): Photo[] {
    return Array.from(this.photos.values()).sort((a, b) => 
      b.createdAt.getTime() - a.createdAt.getTime()
    );
  }

  getPhotoById(id: string): Photo | undefined {
    return this.photos.get(id);
  }

  searchPhotos(query: string): Photo[] {
    const lowerQuery = query.toLowerCase();
    return this.getAllPhotos().filter(photo => 
      photo.caption?.toLowerCase().includes(lowerQuery)
    );
  }

  // Chat methods
  createChat(participantIds: string[]): Chat {
    const id = uuidv4();
    const chat: Chat = {
      id,
      participants: participantIds,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.chats.set(id, chat);
    return chat;
  }

  getChatById(id: string): Chat | undefined {
    return this.chats.get(id);
  }

  getUserChats(userId: string): Chat[] {
    return Array.from(this.chats.values())
      .filter(chat => chat.participants.includes(userId))
      .sort((a, b) => b.updatedAt.getTime() - a.updatedAt.getTime());
  }

  // Message methods
  createMessage(chatId: string, senderId: string, content: string): Message {
    const id = uuidv4();
    const message: Message = {
      id,
      chatId,
      senderId,
      content,
      createdAt: new Date(),
    };
    this.messages.set(id, message);
    
    // Update chat's last message and updatedAt
    const chat = this.chats.get(chatId);
    if (chat) {
      chat.lastMessage = message;
      chat.updatedAt = new Date();
    }
    
    return message;
  }

  getChatMessages(chatId: string): Message[] {
    return Array.from(this.messages.values())
      .filter(msg => msg.chatId === chatId)
      .sort((a, b) => a.createdAt.getTime() - b.createdAt.getTime());
  }
}

export const db = new Database();

