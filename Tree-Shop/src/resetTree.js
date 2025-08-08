const mongoose = require('mongoose');
const Tree = require('./config/db'); // Import the Tree model
var express = require('express');

// Kết nối tới MongoDB
mongoose.connect('mongodb://localhost:27017/TreeShop', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const router = express.Router();

// ✅ API reset toàn bộ cây
router.post('/reset', async (req, res) => {
  try {
    const result = await Tree.deleteMany({});
    res.json({
      success: true,
      message: `Đã xóa ${result.deletedCount} cây khỏi TreeCollection`
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: 'Lỗi khi reset dữ liệu',
      error: err.message
    });
  }
});
module.exports = router;
