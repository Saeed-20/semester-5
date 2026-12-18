/*
 * Lab 12: REST API Development and CRUD Operations
 * Lab Task 3 - API versioning: routes live under /api/v1/... so that when the
 * response shape changes later, a new /api/v2 can be introduced while old
 * clients keep working against v1. Versioning the URI makes the contract
 * explicit and avoids breaking existing consumers silently.
 * (Unversioned /api/products and /api/auth are also mounted for Lab 14.)
 */
const express = require('express');
const mongoose = require('mongoose');
const productRoutes = require('./routes/products');
const authRoutes = require('./routes/auth');

const app = express();
const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGODB_URI || process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/lab12db';
app.use(express.json());

mongoose.connect(MONGO_URI)
  .then(() => console.log('Connected to MongoDB'))
  .catch((err) => {
    console.error('MongoDB connection failed:', err.message);
    console.error('Start MongoDB locally or set MONGODB_URI to a MongoDB Atlas connection string, then restart.');
  });

app.use('/api/v1/products', productRoutes);
app.use('/api/v1/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/auth', authRoutes);
app.get('/', (req, res) => res.json({ success: true, data: { lab: 12, version: 'v1' } }));

// Activity 2: 404 handler + centralized error handler
app.use((req, res) => res.status(404).json({ success: false, error: 'Route not found' }));
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ success: false, error: 'Internal server error' });
});

app.listen(PORT, () => console.log(`Lab 12 running at http://localhost:${PORT}`));
