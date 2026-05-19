const mongoose = require('mongoose');

const storageRecordSchema = new mongoose.Schema({
  user_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  item_name: { type: String, required: true },
  category: { type: String, required: true },
  quantity: { type: Number, required: true, default: 0 },
  location: { type: String },
  status: { type: String, enum: ['available', 'reserved', 'depleted'], default: 'available' }
}, { timestamps: true });

module.exports = mongoose.model('StorageRecord', storageRecordSchema);
