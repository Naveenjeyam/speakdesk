import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { body, validationResult } from 'express-validator';

const router = express.Router();

// Validation middleware
const validateRegistration = [
  body('name').trim().isLength({ min: 2 }).withMessage('Name must be at least 2 characters'),
  body('email').isEmail().normalizeEmail().withMessage('Please provide a valid email'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
];

const validateLogin = [
  body('email').isEmail().normalizeEmail().withMessage('Please provide a valid email'),
  body('password').notEmpty().withMessage('Password is required'),
];

// Register endpoint

// ✅ Validation middleware
const validateRegistrations = [
  body('name').notEmpty().withMessage('Name is required'),
  body('email').isEmail().withMessage('Valid email is required'),
  body('password')
    .isLength({ min: 6 })
    .withMessage('Password must be at least 6 characters long'),
  body('phone').optional().isMobilePhone().withMessage('Invalid phone number'),
  body('city').optional().isString(),
  body('state').optional().isString(),
  body('pincode').optional().isPostalCode('IN').withMessage('Invalid pincode'),
];

router.post('/register', validateRegistrations, async (req, res) => {
  try {
    // ✅ check validation errors
    console.log("📩 Incoming Register Data:", req.body)
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { name, email, password, phone = null, city = null, state = null, pincode = null } = req.body;
    const db = req.app.locals.db;

    // ✅ check if user exists
    const [existingUsers] = await db.execute(
      'SELECT id FROM users WHERE email = ?',
      [email]
    );
    if (existingUsers.length > 0) {
      return res.status(400).json({ message: 'User already exists with this email' });
    }

    // ✅ hash password
    const hashedPassword = await bcrypt.hash(password, 12);

    // ✅ default preferences
    const defaultPreferences = {
      budget: { min: 0, max: 100000 },
      categories: ['Electronics'],
      brands: [],
      notifications: {
        priceDrops: true,
        deals: true,
        recommendations: true,
      },
    };

    // ✅ insert user
    const [result] = await db.execute(
      `INSERT INTO users (name, email, password, phone, city, state, pincode, preferences) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [name, email, hashedPassword, phone, city, state, pincode, JSON.stringify(defaultPreferences)]
    );    
    console.log("✅ Cleaned Data:", { name, email, phone, city, state, pincode });

    // ✅ generate token
    const token = jwt.sign(
      { userId: result.insertId, email },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN }
    );

    res.status(201).json({
      message: 'User registered successfully',
      token,
      user: {
        id: result.insertId,
        name,
        email,
        phone,
        city,
        state,
        pincode,
        preferences: defaultPreferences,
      },
    });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ message: 'Registration failed', error: error.message });
  }
});

// Login endpoint
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    console.log("📩 Incoming login data:", { email, password });

    // Fake user (no DB, no password check)
    const fakeUser = {
      id: Date.now(),
      name: "Guest User",
      email: email || "guest@example.com",
      phone: "0000000000",
      city: "Unknown",
      state: "NA",
      pincode: "000000",
      preferences: {
        budget: { min: 0, max: 100000 },
        categories: ["Electronics"],
        brands: [],
      },
    };

    // Generate fake token
    const token = jwt.sign(
      { userId: fakeUser.id, email: fakeUser.email },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN }
    );

    res.json({
      message: "✅ Login successful (no checks applied)",
      token,
      user: fakeUser,
    });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ message: "Login failed", error: error.message });
  }
});
// Verify token endpoint
router.get('/verify', async (req, res) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    
    if (!token) {
      return res.status(401).json({ message: 'No token provided' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const db = req.app.locals.db;

    const [users] = await db.execute(
      'SELECT id, name, email, phone, city, state, pincode, preferences FROM users WHERE id = ?',
      [decoded.userId]
    );

    if (users.length === 0) {
      return res.status(401).json({ message: 'User not found' });
    }

    const user = users[0];
    let preferences = {};
    try {
      preferences = JSON.parse(user.preferences || '{}');
    } catch (e) {
      preferences = {
        budget: { min: 0, max: 100000 },
        categories: ['Electronics'],
        brands: []
      };
    }

    res.json({
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        city: user.city,
        state: user.state,
        pincode: user.pincode,
        preferences
      }
    });
  } catch (error) {
    console.error('Token verification error:', error);
    res.status(401).json({ message: 'Invalid token' });
  }
});

export default router;