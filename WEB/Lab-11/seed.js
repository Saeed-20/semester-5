// Lab Task 3: seed script - run with: node seed.js
const mongoose = require('mongoose');
const Product = require('./models/Product');
const MONGO_URI = process.env.MONGODB_URI || process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/lab11db';
const samples = [
  { name: 'Wireless Mouse', price: 2500, category: 'Accessories', stock: 40 },
  { name: 'Mechanical Keyboard', price: 8500, category: 'Accessories', stock: 25 },
  { name: 'USB-C Hub', price: 4200, category: 'Accessories', stock: 30 },
  { name: 'Laptop Stand', price: 3500, category: 'Accessories', stock: 18 },
  { name: 'Noise Cancelling Headphones', price: 15000, category: 'Audio', stock: 12 },
  { name: 'Webcam HD', price: 6500, category: 'Electronics', stock: 20 },
  { name: 'Bluetooth Speaker', price: 7500, category: 'Audio', stock: 15 },
  { name: 'Monitor 24 inch', price: 42000, category: 'Electronics', stock: 8 }
];
(async () => {
  try {
    await mongoose.connect(MONGO_URI);
    await Product.deleteMany({});
    const inserted = await Product.insertMany(samples);
    console.log(`Seed complete: inserted ${inserted.length} products.`);
  } catch (err) {
    console.error('Seed failed:', err.message);
    console.error('Start MongoDB locally or set MONGODB_URI, then run node seed.js again.');
    process.exitCode = 1;
  } finally { await mongoose.disconnect(); }
})();
