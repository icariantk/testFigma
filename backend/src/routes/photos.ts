import { Router, Response } from 'express';
import { db } from '../database';
import { authMiddleware, AuthRequest } from '../middleware/auth';

const router = Router();

// Get all photos
router.get('/', authMiddleware, (req: AuthRequest, res: Response) => {
  try {
    const photos = db.getAllPhotos();
    
    // Enrich photos with user information
    const photosWithUsers = photos.map(photo => {
      const user = db.getUserById(photo.userId);
      const { password: _, ...userWithoutPassword } = user || {};
      return {
        ...photo,
        user: userWithoutPassword,
      };
    });

    res.json(photosWithUsers);
  } catch (error) {
    console.error('Get photos error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Search photos
router.get('/search', authMiddleware, (req: AuthRequest, res: Response) => {
  try {
    const query = req.query.q as string;
    
    if (!query) {
      return res.status(400).json({ error: 'Search query is required' });
    }

    const photos = db.searchPhotos(query);
    
    // Enrich photos with user information
    const photosWithUsers = photos.map(photo => {
      const user = db.getUserById(photo.userId);
      const { password: _, ...userWithoutPassword } = user || {};
      return {
        ...photo,
        user: userWithoutPassword,
      };
    });

    res.json(photosWithUsers);
  } catch (error) {
    console.error('Search photos error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get photo by ID
router.get('/:id', authMiddleware, (req: AuthRequest, res: Response) => {
  try {
    const photo = db.getPhotoById(req.params.id);
    
    if (!photo) {
      return res.status(404).json({ error: 'Photo not found' });
    }

    const user = db.getUserById(photo.userId);
    const { password: _, ...userWithoutPassword } = user || {};

    res.json({
      ...photo,
      user: userWithoutPassword,
    });
  } catch (error) {
    console.error('Get photo error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;

