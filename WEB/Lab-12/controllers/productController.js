const Product = require('../models/Product');

// Lab Task 1: search, category filter and pagination with meta
exports.getAll = async (req, res, next) => {
  try {
    const { search = '', category = '' } = req.query;
    const page = Math.max(1, Number(req.query.page || 1));
    const limit = Math.max(1, Number(req.query.limit || 10));
    const filter = {};
    if (search) filter.name = { $regex: search, $options: 'i' };
    if (category) filter.category = category;
    const total = await Product.countDocuments(filter);
    const data = await Product.find(filter).skip((page - 1) * limit).limit(limit);
    res.json({ success: true, data, meta: { total, page, limit, pages: Math.ceil(total / limit) } });
  } catch (err) { next(err); }
};
exports.getOne = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ success: false, error: 'Product not found' });
    res.json({ success: true, data: product });
  } catch { res.status(404).json({ success: false, error: 'Product not found' }); }
};
exports.create = async (req, res) => {
  try { res.status(201).json({ success: true, data: await Product.create(req.body) }); }
  catch (err) { res.status(400).json({ success: false, error: err.message }); }
};
exports.update = async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!product) return res.status(404).json({ success: false, error: 'Product not found' });
    res.json({ success: true, data: product });
  } catch (err) { res.status(400).json({ success: false, error: err.message }); }
};
exports.remove = async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) return res.status(404).json({ success: false, error: 'Product not found' });
    res.json({ success: true, data: {} });
  } catch { res.status(404).json({ success: false, error: 'Product not found' }); }
};
