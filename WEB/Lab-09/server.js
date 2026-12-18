// Lab 09: Request/Response Handling with Express
const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Activity 3 (preview): simple logging middleware
app.use((req, res, next) => { console.log(req.method, req.url); next(); });

const nav = '<nav><a href="/">Home</a> | <a href="/about">About</a> | <a href="/services">Services</a> | <a href="/contact">Contact</a> | <a href="/register">Register</a></nav>';
const page = (title, body) => `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><title>${title}</title></head><body>${nav}<h1>${title}</h1>${body}</body></html>`;

let products = [
  { id: 1, name: 'Wireless Mouse', category: 'Accessories', price: 2500 },
  { id: 2, name: 'Mechanical Keyboard', category: 'Accessories', price: 8500 },
  { id: 3, name: 'Headphones', category: 'Audio', price: 15000 }
];
const posts = [
  { id: 1, title: 'Getting Started with Express', body: 'Express makes routing simple.' },
  { id: 2, title: 'Understanding HTTP Methods', body: 'GET, POST, PUT and DELETE explained.' }
];

// Activity 1-2 + Lab Tasks 1 & 4: HTML pages with navigation
app.get('/', (req, res) => res.send(page('Home', '<p>Welcome to the Lab 09 Express app.</p><ul>' +
  posts.map((p) => `<li><a href="/post/${p.id}">${p.title}</a></li>`).join('') + '</ul>')));
app.get('/about', (req, res) => res.send(page('About', '<p>About this web technologies lab.</p>')));
app.get('/services', (req, res) => res.send(page('Services', '<ul><li>Web development</li><li>API design</li></ul>')));
app.get('/post/:id', (req, res) => {
  const post = posts.find((p) => p.id === Number(req.params.id));
  if (!post) return res.status(404).send(page('Not Found', '<p>Post not found.</p>'));
  res.send(page(post.title, `<p>${post.body}</p>`));
});
app.get('/contact', (req, res) => res.send(page('Contact',
  '<form method="POST" action="/contact"><label>Message <input name="message" required></label> <button>Send</button></form>')));
app.post('/contact', (req, res) => res.send(page('Thanks', `<p>Feedback received: ${String(req.body.message || '')}</p>`)));

// Activity 2: JSON response
app.get('/api/info', (req, res) => res.json({ lab: 9, topic: 'Express request/response', status: 'running' }));

// Activity 3: params + query strings
app.get('/hello/:name', (req, res) => res.json({ message: `Hello, ${req.params.name}`, query: req.query }));

// Lab Task 3: search with query parameters
app.get('/search', (req, res) => {
  const term = (req.query.term || '').toLowerCase();
  const category = (req.query.category || '').toLowerCase();
  const matches = products.filter((p) =>
    (!term || p.name.toLowerCase().includes(term)) &&
    (!category || p.category.toLowerCase() === category));
  if (!matches.length) return res.json({ message: 'No products found', results: [] });
  res.json({ count: matches.length, results: matches });
});

// Activity 4 + Lab Task 2: REST-style CRUD on an in-memory array (router)
const router = express.Router();
router.get('/', (req, res) => res.json(products));
router.get('/:id', (req, res) => {
  const product = products.find((p) => p.id === Number(req.params.id));
  if (!product) return res.status(404).json({ error: 'Product not found' });
  res.json(product);
});
router.post('/', (req, res) => {
  const { name, category, price } = req.body;
  if (!name || price === undefined) return res.status(400).json({ error: 'name and price are required' });
  const product = { id: products.length ? Math.max(...products.map((p) => p.id)) + 1 : 1, name, category: category || 'General', price: Number(price) };
  products.push(product); res.status(201).json(product);
});
router.put('/:id', (req, res) => {
  const product = products.find((p) => p.id === Number(req.params.id));
  if (!product) return res.status(404).json({ error: 'Product not found' });
  Object.assign(product, req.body, { id: product.id }); res.json(product);
});
router.delete('/:id', (req, res) => {
  const index = products.findIndex((p) => p.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ error: 'Product not found' });
  products.splice(index, 1); res.json({ message: 'Deleted successfully' });
});
app.use('/products', router);

// Activity 5 + Lab Task 5: registration via GET then POST
app.get('/register', (req, res) => res.send(page('Register',
  '<form method="GET" action="/register-result"><label>Name <input name="name" required></label> ' +
  '<label>Email <input name="email" type="email" required></label> <button>Submit via GET</button></form>' +
  '<form method="POST" action="/register-result"><label>Name <input name="name" required></label> ' +
  '<label>Email <input name="email" type="email" required></label> <button>Submit via POST</button></form>')));
app.get('/register-result', (req, res) => res.send(page('Received via GET',
  `<p>Name: ${req.query.name || ''}</p><p>Email: ${req.query.email || ''}</p><p>GET data is visible in the URL.</p>`)));
app.post('/register-result', (req, res) => res.send(page('Received via POST',
  `<p>Name: ${req.body.name || ''}</p><p>Email: ${req.body.email || ''}</p><p>POST data travels in the request body.</p>`)));

app.use((req, res) => res.status(404).json({ error: 'Route not found' }));
app.listen(PORT, () => console.log(`Lab 09 running at http://localhost:${PORT}`));
