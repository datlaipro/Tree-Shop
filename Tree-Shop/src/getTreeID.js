const express = require('express');
const Tree = require('./config/db'); // Import model

const router = express.Router();

// ✅ API: Lấy một cây theo ID
router.get('/gettreesid/:id', async (req, res) => {
  try {
    const id = req.params.id;
    const tree = await Tree.findById(id);

    if (!tree) {
      return res.status(404).json({ success: false, message: 'Không tìm thấy cây' });
    }

    res.json({ success: true, data: tree });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Lỗi khi lấy cây', error: err.message });
  }
});

module.exports = router;
