const mongoose = require('mongoose');
const studentSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, trim: true, lowercase: true },
  marks: { type: Number, default: 0, min: [0, 'Marks cannot be negative'], max: [100, 'Marks cannot exceed 100'] },
  createdAt: { type: Date, default: Date.now }
});
module.exports = mongoose.model('Student', studentSchema);
