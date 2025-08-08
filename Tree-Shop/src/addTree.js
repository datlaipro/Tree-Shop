const mongoose = require('mongoose');
const Tree = require('./config/db'); // Import the Tree model
var express = require('express');

// Kết nối tới MongoDB
mongoose.connect('mongodb://localhost:27017/TreeShop', {
    useNewUrlParser: true,
    useUnifiedTopology: true,
});

const router = express.Router();

// POST /api/trees
router.post('/addtrees', async (req, res) => {
    try {
        const { treename, description, image } = req.body;

        const newTree = new Tree({
            treename,
            description,
            image
        });

        const savedTree = await newTree.save();
        res.status(201).json({ success: true, tree: savedTree });
    } catch (err) {
        console.error('❌ Lỗi khi thêm cây:', err.message);
        res.status(500).json({ success: false, error: err.message });
    }
});

module.exports = router;