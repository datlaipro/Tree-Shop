const express = require('express');
const Tree = require('./config/db'); // import model Tree

const router = express.Router();

// ✅ API: Sửa cây theo ID
router.put('/update/:id', async (req, res) => {
  try {
    const id = req.params.id;
    const { treename, description, image } = req.body;

    const updatedTree = await Tree.findByIdAndUpdate(
      id,
      { treename, description, image },
      { new: true } // trả về bản ghi sau khi cập nhật
    );

    if (!updatedTree) {
      return res.status(404).json({ success: false, message: 'Không tìm thấy cây để sửa' });
    }

    res.json({ success: true, message: '✅ Cập nhật cây thành công', data: updatedTree });
  } catch (err) {
    res.status(500).json({ success: false, message: '❌ Lỗi khi cập nhật cây', error: err.message });
  }
});

module.exports = router;
