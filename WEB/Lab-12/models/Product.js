const mongoose = require('mongoose');
const productSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  price: { type: Number, required: true, min: [0, 'Price cannot be negative'] },
  category: { type: String, default: 'General', trim: true },
  stock: { type: Number, default: 0, min: [0, 'Stock cannot be negative'] }
}, { timestamps: true });
module.exports = mongoose.model('Product', productSchema);
