const Product = require('../models/Product');
const Category = require('../models/Category');
const slugify = require('../utils/slugify');

class ShopController {

  async home(req, res) {
    const { category, search } = req.query;

    let filter = { isDeleted: false };

    if (category) filter.category = category;

    if (search) {
      filter.$or = [
        { name: new RegExp(search, 'i') },
        { description: new RegExp(search, 'i') }
      ];
    }

    const products = await Product.find(filter).populate('category');
    const categories = await Category.find({ isDeleted: false });

    res.render('customer/index', { products, categories });
  }

  async detail(req, res) {
    const product = await Product
      .findOne({ slug: req.params.slug, isDeleted: false })
      .populate('category');

    res.render('customer/detail', { product });
  }
}

module.exports = new ShopController();
