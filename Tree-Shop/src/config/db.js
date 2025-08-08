// db.js
const mongoose = require('mongoose');
mongoose.connect('mongodb://localhost:27017/TreeShop', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const treeSchema = new mongoose.Schema({
  treename: String,
  description: String,
  image: String,
});

const Tree = mongoose.model('TreeCollection', treeSchema);

module.exports = Tree;
