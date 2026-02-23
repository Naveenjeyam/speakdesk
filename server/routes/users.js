import express from 'express';
import auth from '../middleware/auth.js';

const router = express.Router();

// Get user profile
router.get('/profile', auth, async (req, res) => {
  try {
    const db = req.app.locals.db;
    const userId = req.user.userId;

    const [users] = await db.execute(
      'SELECT id, name, email, phone, city, state, pincode, preferences, created_at FROM users WHERE id = ?',
      [userId]
    );

    if (users.length === 0) {
      return res.status(404).json({ message: 'User not found' });
    }

    const user = users[0];
    let preferences = {};
    try {
      preferences = JSON.parse(user.preferences || '{}');
    } catch (e) {
      preferences = { budget: { min: 0, max: 100000 }, categories: ['Electronics'], brands: [] };
    }

    res.json({
      user: {
        ...user,
        preferences
      }
    });
  } catch (error) {
    console.error('Profile fetch error:', error);
    res.status(500).json({ message: 'Failed to fetch profile', error: error.message });
  }
});

// Update user profile
router.put('/profile', auth, async (req, res) => {
  try {
    const db = req.app.locals.db;
    const userId = req.user.userId;
    const { name, phone, city, state, pincode, preferences } = req.body;

    await db.execute(
      'UPDATE users SET name = ?, phone = ?, city = ?, state = ?, pincode = ?, preferences = ? WHERE id = ?',
      [name, phone, city, state, pincode, JSON.stringify(preferences), userId]
    );

    res.json({ message: 'Profile updated successfully' });
  } catch (error) {
    console.error('Profile update error:', error);
    res.status(500).json({ message: 'Failed to update profile', error: error.message });
  }
});

// Get search history
router.get('/search-history', auth, async (req, res) => {
  try {
    const db = req.app.locals.db;
    const userId = req.user.userId;

    const [history] = await db.execute(
      'SELECT * FROM search_history WHERE user_id = ? ORDER BY created_at DESC LIMIT 50',
      [userId]
    );

    res.json({ history });
  } catch (error) {
    console.error('Search history error:', error);
    res.status(500).json({ message: 'Failed to fetch search history', error: error.message });
  }
});

// Add to search history
router.post('/search-history', auth, async (req, res) => {
  try {
    const db = req.app.locals.db;
    const userId = req.user.userId;
    const { query, resultsCount } = req.body;

    await db.execute(
      'INSERT INTO search_history (user_id, query, results_count) VALUES (?, ?, ?)',
      [userId, query, resultsCount]
    );

    res.json({ message: 'Search history updated' });
  } catch (error) {
    console.error('Search history add error:', error);
    res.status(500).json({ message: 'Failed to add search history', error: error.message });
  }
});

// Get wishlist
router.get('/wishlist', auth, async (req, res) => {
  try {
    const db = req.app.locals.db;
    const userId = req.user.userId;

    const [wishlist] = await db.execute(`
      SELECT p.*, w.created_at as added_at 
      FROM wishlist w 
      JOIN products p ON w.product_id = p.id 
      WHERE w.user_id = ? 
      ORDER BY w.created_at DESC
    `, [userId]);

    res.json({ wishlist });
  } catch (error) {
    console.error('Wishlist error:', error);
    res.status(500).json({ message: 'Failed to fetch wishlist', error: error.message });
  }
});

// Add to wishlist
router.post('/wishlist', auth, async (req, res) => {
  try {
    const db = req.app.locals.db;
    const userId = req.user.userId;
    const { productId } = req.body;

    await db.execute(
      'INSERT IGNORE INTO wishlist (user_id, product_id) VALUES (?, ?)',
      [userId, productId]
    );

    res.json({ message: 'Product added to wishlist' });
  } catch (error) {
    console.error('Wishlist add error:', error);
    res.status(500).json({ message: 'Failed to add to wishlist', error: error.message });
  }
});

// Remove from wishlist
router.delete('/wishlist/:productId', auth, async (req, res) => {
  try {
    const db = req.app.locals.db;
    const userId = req.user.userId;
    const { productId } = req.params;

    await db.execute(
      'DELETE FROM wishlist WHERE user_id = ? AND product_id = ?',
      [userId, productId]
    );

    res.json({ message: 'Product removed from wishlist' });
  } catch (error) {
    console.error('Wishlist remove error:', error);
    res.status(500).json({ message: 'Failed to remove from wishlist', error: error.message });
  }
});

export default router;
