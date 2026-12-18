// Lab 15: Web Application Security
// In-memory user store so this lab runs without a database; the security
// techniques (bcrypt, JWT, helmet, CORS, rate limiting, sanitising) are the
// same ones applied to the Lab 12 MongoDB API.
const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const helmet = require('helmet');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;
const SECRET = process.env.JWT_SECRET || 'lab15-dev-secret';

// Activity 2: security headers + explicit CORS allow-list
app.use(helmet());
app.use(cors({ origin: 'http://localhost:5173', methods: ['GET', 'POST', 'PUT', 'DELETE'] }));
app.use(express.json());

// Strip Mongo operator keys ($ / .) from request bodies (mongo-sanitize idea)
function sanitize(value) {
  if (Array.isArray(value)) return value.map(sanitize);
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value)
      .filter(([k]) => !k.startsWith('$') && !k.includes('.'))
      .map(([k, v]) => [k, sanitize(v)]));
  }
  return value;
}
app.use((req, res, next) => { if (req.body) req.body = sanitize(req.body); next(); });

// Activity 2: rate limit login attempts (5 per 10 minutes per IP)
const attempts = new Map();
function loginLimiter(req, res, next) {
  const now = Date.now();
  const list = (attempts.get(req.ip) || []).filter((t) => now - t < 10 * 60 * 1000);
  if (list.length >= 5)
    return res.status(429).json({ success: false, error: 'Too many login attempts, try again later.' });
  list.push(now); attempts.set(req.ip, list); next();
}

const users = new Map(); // username -> { username, passwordHash, role }

// Activity 1: register with bcrypt hashing, never return the password
app.post('/api/auth/register', async (req, res) => {
  const { username, password, role } = req.body;
  if (!username || !password || String(password).length < 8)
    return res.status(400).json({ success: false, error: 'Username and a password of at least 8 characters are required' });
  if (users.has(username)) return res.status(400).json({ success: false, error: 'Username already exists' });
  const passwordHash = await bcrypt.hash(String(password), 10);
  const user = { username, passwordHash, role: role === 'admin' ? 'admin' : 'staff' };
  users.set(username, user);
  res.status(201).json({ success: true, data: { username: user.username, role: user.role } });
});

// Activity 1 + Lab Task 1: login, JWT expires in 2 minutes
app.post('/api/auth/login', loginLimiter, async (req, res) => {
  const { username, password } = req.body;
  if (typeof username !== 'string' || typeof password !== 'string')
    return res.status(400).json({ success: false, error: 'Invalid input' });
  const user = users.get(username);
  if (!user || !(await bcrypt.compare(password, user.passwordHash)))
    return res.status(401).json({ success: false, error: 'Invalid credentials' });
  const token = jwt.sign({ username: user.username, role: user.role }, SECRET, { expiresIn: '2m' });
  res.json({ success: true, data: { username: user.username, token, expiresIn: '2m' } });
});

function requireAuth(req, res, next) {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;
  if (!token) return res.status(401).json({ success: false, error: 'No token provided' });
  try { req.user = jwt.verify(token, SECRET); next(); }
  catch { res.status(401).json({ success: false, error: 'Invalid or expired token' }); }
}
app.get('/api/protected', requireAuth, (req, res) =>
  res.json({ success: true, data: { message: `Hello ${req.user.username}, your token is valid.` } }));

// Activity 3: NoSQL injection demo (unsafe vs safe)
app.post('/api/auth/login-unsafe', (req, res) => {
  // UNSAFE pattern shown for learning only: trusting body objects as query
  // values lets {"password":{"$ne":null}} match any user in a real Mongo query.
  const { username, password } = req.body;
  const user = users.get(username);
  const matched = !!user && (typeof password === 'object' && password !== null
    ? true // simulates the $ne operator matching in MongoDB
    : false);
  res.json({ success: matched, note: 'Unsafe demo: operator objects must never reach a query.' });
});
app.post('/api/auth/login-safe', async (req, res) => {
  const { username, password } = req.body;
  if (typeof username !== 'string' || typeof password !== 'string')
    return res.status(400).json({ success: false, error: 'Invalid input' });
  const user = users.get(username);
  const valid = !!user && await bcrypt.compare(password, user.passwordHash);
  res.json({ success: !!valid });
});

// Activity 3: XSS demo (unsafe reflection vs escaped output)
function escapeHtml(text) {
  return String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}
app.get('/search-unsafe', (req, res) => {
  // UNSAFE: reflects raw input into HTML. Shown only to demonstrate the flaw.
  res.send(`<h2>Results for ${req.query.term || ''}</h2>`);
});
app.get('/search-safe', (req, res) => {
  res.send(`<h2>Results for ${escapeHtml(req.query.term || '')}</h2>`);
});

app.get('/', (req, res) => res.json({ success: true, data: { lab: 15, topic: 'Web Application Security' } }));
app.use((req, res) => res.status(404).json({ success: false, error: 'Route not found' }));

app.listen(PORT, () => console.log(`Lab 15 running at http://localhost:${PORT}`));
