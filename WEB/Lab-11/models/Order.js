const mongoose = require('mongoose');
const orderSchema = new mongoose.Schema({
  product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
  quantity: { type: Number, default: 1, min: 1 },
  customer: { type: String, default: 'Walk-in customer' }
}, { timestamps: true });
module.exports = mongoose.model('Order', orderSchema);
