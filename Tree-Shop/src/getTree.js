const express = require('express');
const Tree = require('./config/db'); // Import the Tree model

const router = express.Router();

// ✅ API: Lấy danh sách cây
router.get('/gettrees', async (req, res) => {
  try {
    const trees = await Tree.find({});
    res.json({ success: true, data: trees });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

module.exports = router;
