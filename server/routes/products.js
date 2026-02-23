import express from 'express';
import auth from '../middleware/auth.js';

const router = express.Router();


// Get all products with filtering and pagination
router.get('/', async (req, res) => {
  try {
    const db = req.app.locals.db;
    const {
      search,
      category,
      brand,
      minPrice,
      maxPrice,
      platform,
      sortBy = 'relevance',
      page = 1,
      limit = 20
    } = req.query;

    let query = 'SELECT * FROM products WHERE availability = true';
    const params = [];

    // Build WHERE clause
    if (search) {
      query += ' AND (name LIKE ? OR description LIKE ?)';
      params.push(`%${search}%`, `%${search}%`);
    }

    if (category) {
      query += ' AND category = ?';
      params.push(category);
    }

    if (brand) {
      query += ' AND brand = ?';
      params.push(brand);
    }

    if (minPrice) {
      query += ' AND price >= ?';
      params.push(parseFloat(minPrice));
    }

    if (maxPrice) {
      query += ' AND price <= ?';
      params.push(parseFloat(maxPrice));
    }

    if (platform) {
      query += ' AND platform = ?';
      params.push(platform);
    }

    // Add sorting
    switch (sortBy) {
      case 'price_low':
        query += ' ORDER BY price ASC';
        break;
      case 'price_high':
        query += ' ORDER BY price DESC';
        break;
      case 'rating':
        query += ' ORDER BY rating DESC';
        break;
      case 'discount':
        query += ' ORDER BY discount_percentage DESC';
        break;
      default:
        query += ' ORDER BY updated_at DESC';
    }

    // Add pagination
    const offset = (parseInt(page) - 1) * parseInt(limit);
    query += ' LIMIT ? OFFSET ?';
    params.push(parseInt(limit), offset);

    const [products] = await db.execute(query, params);

    // Get total count for pagination
    let countQuery = 'SELECT COUNT(*) as total FROM products WHERE availability = true';
    const countParams = [];
    
    if (search) {
      countQuery += ' AND (name LIKE ? OR description LIKE ?)';
      countParams.push(`%${search}%`, `%${search}%`);
    }
    if (category) {
      countQuery += ' AND category = ?';
      countParams.push(category);
    }
    if (brand) {
      countQuery += ' AND brand = ?';
      countParams.push(brand);
    }
    if (minPrice) {
      countQuery += ' AND price >= ?';
      countParams.push(parseFloat(minPrice));
    }
    if (maxPrice) {
      countQuery += ' AND price <= ?';
      countParams.push(parseFloat(maxPrice));
    }
    if (platform) {
      countQuery += ' AND platform = ?';
      countParams.push(platform);
    }

    const [countResult] = await db.execute(countQuery, countParams);
    const total = countResult[0].total;

    res.json({
      products,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / parseInt(limit))
      }
    });
  } catch (error) {
    console.error('Products fetch error:', error);
    res.status(500).json({ message: 'Failed to fetch products', error: error.message });
  }
});

// Get product recommendations
router.get('/recommendations', auth, async (req, res) => {
  try {
    const db = req.app.locals.db;
    const userId = req.user.userId;

    // Get user preferences
    const [users] = await db.execute(
      'SELECT preferences FROM users WHERE id = ?',
      [userId]
    );

    if (users.length === 0) {
      return res.status(404).json({ message: 'User not found' });
    }

    let preferences = {};
    try {
      preferences = JSON.parse(users[0].preferences || '{}');
    } catch (e) {
      preferences = { budget: { min: 0, max: 100000 }, categories: ['Electronics'], brands: [] };
    }

    // Build recommendation query based on preferences
    let query = `
      SELECT *, 
      CASE 
        WHEN brand IN (${preferences.brands?.map(() => '?').join(',') || "''"}) THEN 20
        ELSE 0
      END +
      CASE 
        WHEN category IN (${preferences.categories?.map(() => '?').join(',') || "''"}) THEN 15
        ELSE 0
      END +
      CASE 
        WHEN price BETWEEN ? AND ? THEN 25
        ELSE 0
      END +
      (rating * 10) +
      (discount_percentage / 2) as recommendation_score
      FROM products 
      WHERE availability = true
      ORDER BY recommendation_score DESC
      LIMIT 10
    `;

    const params = [
      ...(preferences.brands || []),
      ...(preferences.categories || []),
      preferences.budget?.min || 0,
      preferences.budget?.max || 100000
    ];

    const [recommendations] = await db.execute(query, params);

    res.json({ recommendations });
  } catch (error) {
    console.error('Recommendations error:', error);
    res.status(500).json({ message: 'Failed to get recommendations', error: error.message });
  }
});

// Get trending products
router.get('/trending', async (req, res) => {
  try {
    const db = req.app.locals.db;
    
    const [trending] = await db.execute(`
      SELECT * FROM products 
      WHERE availability = true 
      ORDER BY (rating * review_count * discount_percentage) DESC 
      LIMIT 10
    `);

    res.json({ trending });
  } catch (error) {
    console.error('Trending products error:', error);
    res.status(500).json({ message: 'Failed to get trending products', error: error.message });
  }
});

// Get categories
router.get('/categories', async (req, res) => {
  try {
    const db = req.app.locals.db;
    
    const [categories] = await db.execute(`
      SELECT DISTINCT category, COUNT(*) as count 
      FROM products 
      WHERE availability = true 
      GROUP BY category 
      ORDER BY count DESC
    `);

    res.json({ categories });
  } catch (error) {
    console.error('Categories error:', error);
    res.status(500).json({ message: 'Failed to get categories', error: error.message });
  }
});

// Get brands
router.get('/brands', async (req, res) => {
  try {
    const db = req.app.locals.db;
    
    const [brands] = await db.execute(`
      SELECT DISTINCT brand, COUNT(*) as count 
      FROM products 
      WHERE availability = true AND brand IS NOT NULL 
      GROUP BY brand 
      ORDER BY count DESC
    `);

    res.json({ brands });
  } catch (error) {
    console.error('Brands error:', error);
    res.status(500).json({ message: 'Failed to get brands', error: error.message });
  }
});

export default router;