import { Router, Response } from 'express';
import { db } from '../database';
import { authMiddleware, AuthRequest } from '../middleware/auth';

const router = Router();

// Get all chats for current user
router.get('/', authMiddleware, (req: AuthRequest, res: Response) => {
  try {
    const chats = db.getUserChats(req.userId!);
    
    // Enrich chats with participant information
    const chatsWithUsers = chats.map(chat => {
      const participants = chat.participants.map(userId => {
        const user = db.getUserById(userId);
        if (!user) return null;
        const { password: _, ...userWithoutPassword } = user;
        return userWithoutPassword;
      }).filter(Boolean);

      // Get the other participant (not the current user)
      const otherParticipant = participants.find(p => p?.id !== req.userId);

      return {
        ...chat,
        participants,
        otherParticipant,
      };
    });

    res.json(chatsWithUsers);
  } catch (error) {
    console.error('Get chats error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get messages for a chat
router.get('/:id/messages', authMiddleware, (req: AuthRequest, res: Response) => {
  try {
    const chat = db.getChatById(req.params.id);
    
    if (!chat) {
      return res.status(404).json({ error: 'Chat not found' });
    }

    // Verify user is participant
    if (!chat.participants.includes(req.userId!)) {
      return res.status(403).json({ error: 'Access denied' });
    }

    const messages = db.getChatMessages(req.params.id);
    
    // Enrich messages with sender information
    const messagesWithUsers = messages.map(message => {
      const sender = db.getUserById(message.senderId);
      const { password: _, ...senderWithoutPassword } = sender || {};
      return {
        ...message,
        sender: senderWithoutPassword,
      };
    });

    res.json(messagesWithUsers);
  } catch (error) {
    console.error('Get messages error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Send a message
router.post('/:id/messages', authMiddleware, (req: AuthRequest, res: Response) => {
  try {
    const chat = db.getChatById(req.params.id);
    
    if (!chat) {
      return res.status(404).json({ error: 'Chat not found' });
    }

    // Verify user is participant
    if (!chat.participants.includes(req.userId!)) {
      return res.status(403).json({ error: 'Access denied' });
    }

    const { content } = req.body;
    
    if (!content) {
      return res.status(400).json({ error: 'Message content is required' });
    }

    const message = db.createMessage(req.params.id, req.userId!, content);
    
    const sender = db.getUserById(message.senderId);
    const { password: _, ...senderWithoutPassword } = sender || {};

    res.status(201).json({
      ...message,
      sender: senderWithoutPassword,
    });
  } catch (error) {
    console.error('Send message error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;

