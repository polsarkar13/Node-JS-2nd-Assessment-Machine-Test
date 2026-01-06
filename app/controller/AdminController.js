const Product = require('../models/Product');
const Category = require('../models/Category');

class AdminController {

  async dashboard(req, res) {

    const productCount = await Product.countDocuments({ isDeleted: false });
    const categoryCount = await Category.countDocuments({ isDeleted: false });

    res.render('admin/dashboard', {
      productCount,
      categoryCount
    });
  }
}

module.exports = new AdminController();
