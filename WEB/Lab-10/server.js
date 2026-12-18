// Lab 10: Sessions and Middleware
const express = require('express');
const session = require('express-session');
const app = express();
const PORT = process.env.PORT || 3000;
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(session({ secret: process.env.SESSION_SECRET || 'lab10-secret', resave: false, saveUninitialized: true }));

// Activity 3: custom logging middleware
app.use((req, res, next) => { console.log(new Date().toISOString(), req.method, req.url); next(); });

// Activity 1: cookie-based visit counter (manual cookie handling)
app.get('/visits', (req, res) => {
  const cookies = Object.fromEntries((req.headers.cookie || '').split(';').filter(Boolean)
    .map((c) => c.trim().split('=').map(decodeURIComponent)));
  const visits = Number(cookies.visits || 0) + 1;
  res.setHeader('Set-Cookie', `visits=${visits}; Path=/; HttpOnly`);
  res.json({ visits, message: `You have visited ${visits} time(s).` });
});

// Activity 2 + Lab Task 2: login/logout with role in session
const users = {
  admin: { password: 'admin123', role: 'admin' },
  guest: { password: 'guest123', role: 'guest' }
};
app.post('/login', (req, res) => {
  const { username, password } = req.body;
  const user = users[username];
  if (!user || user.password !== password) return res.status(401).json({ error: 'Invalid credentials' });
  req.session.user = { username, role: user.role };
  res.json({ message: `Logged in as ${username}`, role: user.role });
});
app.post('/logout', (req, res) => req.session.destroy(() => res.json({ message: 'Logged out' })));
function requireLogin(req, res, next) {
  if (!req.session.user) return res.status(401).json({ error: 'Please log in first' });
  next();
}
function requireAdmin(req, res, next) {
  if (!req.session.user) return res.status(401).json({ error: 'Please log in first' });
  if (req.session.user.role !== 'admin') return res.status(403).json({ error: 'Forbidden: admin only' });
  next();
}
app.get('/profile', requireLogin, (req, res) => res.json({ user: req.session.user }));
app.get('/admin/reports', requireAdmin, (req, res) => res.json({ report: 'Sales report (admin only)' }));

// Lab Task 1: session shopping cart
app.post('/cart/add', (req, res) => {
  const item = String(req.body.item || '').trim();
  if (!item) return res.status(400).json({ error: 'item is required' });
  req.session.cart = req.session.cart || [];
  req.session.cart.push(item);
  res.status(201).json({ cart: req.session.cart });
});
app.get('/cart', (req, res) => res.json({ cart: req.session.cart || [] }));
app.post('/cart/clear', (req, res) => { req.session.cart = []; res.json({ cart: [] }); });

// Lab Task 3: custom rate limiter, 5 requests / 10 seconds / IP, only on /search
const hits = new Map();
function rateLimit(req, res, next) {
  const now = Date.now();
  const list = (hits.get(req.ip) || []).filter((t) => now - t < 10000);
  if (list.length >= 5) return res.status(429).json({ error: 'Too Many Requests' });
  list.push(now); hits.set(req.ip, list); next();
}
app.get('/search', rateLimit, (req, res) => res.json({ term: req.query.term || '', results: [] }));

app.get('/', (req, res) => res.json({
  lab: 10, routes: ['GET /visits', 'POST /login', 'POST /logout', 'GET /profile',
    'GET /admin/reports', 'POST /cart/add', 'GET /cart', 'POST /cart/clear', 'GET /search']
}));

// Activity 3: centralized error handling (demo route + handler)
app.get('/boom', () => { throw new Error('Demo error'); });
app.use((req, res) => res.status(404).json({ error: 'Route not found' }));
app.use((err, req, res, next) => { console.error(err.stack); res.status(500).json({ error: 'Internal server error' }); });

app.listen(PORT, () => console.log(`Lab 10 running at http://localhost:${PORT}`));
