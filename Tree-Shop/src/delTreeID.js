const express = require('express');
const Tree = require('./config/db'); // Import the Tree model

const router = express.Router();

// ✅ API: Xóa cây theo ID
router.delete('/delete/:id', async (req, res) => {
  try {
    const id = req.params.id;
    const deleted = await Tree.findByIdAndDelete(id);

    if (!deleted) {
      return res.status(404).json({ success: false, message: 'Không tìm thấy cây để xóa' });
    }

    res.json({ success: true, message: '✅ Đã xóa cây thành công', data: deleted });
  } catch (err) {
    res.status(500).json({ success: false, message: '❌ Lỗi khi xóa cây', error: err.message });
  }
});

module.exports = router;
