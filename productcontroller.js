const Product = require('./product');

exports.addProduct = async (req, res) => {
  const { title, description, price, image, farmerId } = req.body;
  try {
    const product = await Product.create({ title, description, price, image, farmerId });
    res.status(201).json(product);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.getAllProducts = async (req, res) => {
  try {
    const products = await Product.find().populate('farmerId', 'name');
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
