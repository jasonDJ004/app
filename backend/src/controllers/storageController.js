const StorageRecord = require('../models/StorageRecord');

exports.getRecords = async (req, res) => {
  try {
    const filter = req.user.role === 'admin' ? {} : { user_id: req.user._id };
    if (req.query.search) filter.item_name = { $regex: req.query.search, $options: 'i' };
    
    const records = await StorageRecord.find(filter).populate('user_id', 'name email').sort('-createdAt');
    res.json(records);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.createRecord = async (req, res) => {
  try {
    const record = await StorageRecord.create({ ...req.body, user_id: req.user._id });
    res.status(201).json(record);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateRecord = async (req, res) => {
  try {
    const record = await StorageRecord.findById(req.params.id);
    if (!record) return res.status(404).json({ message: 'Record not found' });
    
    if (record.user_id.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized' });
    }

    const updated = await StorageRecord.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteRecord = async (req, res) => {
  try {
    const record = await StorageRecord.findById(req.params.id);
    if (!record) return res.status(404).json({ message: 'Record not found' });
    
    if (record.user_id.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized' });
    }

    await record.deleteOne();
    res.json({ message: 'Record removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getAnalytics = async (req, res) => {
  try {
    const totalItems = await StorageRecord.countDocuments();
    const totalQuantity = await StorageRecord.aggregate([{ $group: { _id: null, total: { $sum: '$quantity' } } }]);
    res.json({
      totalItems,
      totalQuantity: totalQuantity[0]?.total || 0
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
