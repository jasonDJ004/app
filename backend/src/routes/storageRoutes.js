const express = require('express');
const router = express.Router();
const { getRecords, createRecord, updateRecord, deleteRecord, getAnalytics } = require('../controllers/storageController');
const { protect, admin } = require('../middleware/authMiddleware');

router.route('/')
  .get(protect, getRecords)
  .post(protect, createRecord);

router.get('/analytics', protect, admin, getAnalytics);

router.route('/:id')
  .put(protect, updateRecord)
  .delete(protect, deleteRecord);

module.exports = router;
