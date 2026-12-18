// Lab 11: Database Connectivity through Mongoose / MongoDB
const express = require('express');
const mongoose = require('mongoose');
const Student = require('./models/Student');
const Product = require('./models/Product');
const Order = require('./models/Order');

const app = express();
const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGODB_URI || process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/lab11db';
app.use(express.json());

async function connect() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('Connected to MongoDB');
    // Activity 1: insert sample students on first run only
    if (await Student.countDocuments() === 0) {
      await Student.insertMany([
        { name: 'Ayesha', email: 'ayesha@test.com', marks: 78 },
        { name: 'Bilal', email: 'bilal@test.com', marks: 55 }
      ]);
      console.log('Inserted sample students');
    }
  } catch (err) {
    console.error('MongoDB connection failed:', err.message);
    console.error('Start MongoDB locally or set MONGODB_URI to a MongoDB Atlas connection string, then restart.');
  }
}
connect();

function crud(router, Model) {
  router.post('/', async (req, res) => {
    try { res.status(201).json(await Model.create(req.body)); }
    catch (err) { res.status(400).json({ error: err.message }); }
  });
  router.get('/', async (req, res) => res.json(await Model.find()));
  router.get('/:id', async (req, res) => {
    try {
      const doc = await Model.findById(req.params.id);
      if (!doc) return res.status(404).json({ error: 'Not found' });
      res.json(doc);
    } catch { res.status(404).json({ error: 'Not found' }); }
  });
  router.put('/:id', async (req, res) => {
    try {
      const doc = await Model.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
      if (!doc) return res.status(404).json({ error: 'Not found' });
      res.json(doc);
    } catch (err) { res.status(400).json({ error: err.message }); }
  });
  router.delete('/:id', async (req, res) => {
    try {
      const doc = await Model.findByIdAndDelete(req.params.id);
      if (!doc) return res.status(404).json({ error: 'Not found' });
      res.json({ message: 'Deleted successfully' });
    } catch { res.status(404).json({ error: 'Not found' }); }
  });
  return router;
}

// Activity 3: filtering + pagination for students (registered before generic CRUD list)
app.get('/students', async (req, res) => {
  const minMarks = Number(req.query.minMarks || 0);
  const page = Math.max(1, Number(req.query.page || 1));
  const limit = Math.max(1, Number(req.query.limit || 10));
  const filter = { marks: { $gte: minMarks } };
  const total = await Student.countDocuments(filter);
  const results = await Student.find(filter).sort({ marks: -1 }).skip((page - 1) * limit).limit(limit);
  res.json({ page, limit, total, results });
});
const studentRouter = crud(express.Router(), Student);
studentRouter.stack = studentRouter.stack.filter((layer) => !(layer.route && layer.route.path === '/' && layer.route.methods.get));
app.use('/students', studentRouter);

// Lab Task 1: product catalogue CRUD
app.use('/products', crud(express.Router(), Product));

// Lab Task 2: orders referencing products, populated on read
app.post('/orders', async (req, res) => {
  try { res.status(201).json(await Order.create(req.body)); }
  catch (err) { res.status(400).json({ error: err.message }); }
});
app.get('/orders/:id', async (req, res) => {
  try {
    const order = await Order.findById(req.params.id).populate('product');
    if (!order) return res.status(404).json({ error: 'Not found' });
    res.json(order);
  } catch { res.status(404).json({ error: 'Not found' }); }
});

app.get('/', (req, res) => res.json({ lab: 11, db: mongoose.connection.readyState === 1 ? 'connected' : 'not connected' }));
app.listen(PORT, () => console.log(`Lab 11 running at http://localhost:${PORT}`));
