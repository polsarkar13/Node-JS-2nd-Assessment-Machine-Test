const Product = require('../models/Product');
const Category = require('../models/Category');
const slugify = require('../utils/slugify');
const { deleteFile } = require('../utils/file');

class AdminProductController {

  async index(req, res) {
    const products = await Product
      .find({ isDeleted: false })
      .populate('category');

    res.render('admin/products/index', { products });
  }

  async create(req, res) {
    const categories = await Category.find({ isDeleted: false });
    res.render('admin/products/create', { categories });
  }

  async store(req, res) {
    await Product.create({
      name: req.body.name,
      slug: slugify(req.body.name),
      category: req.body.category,
      description: req.body.description,
      image: req.file?.filename
    });

    req.flash('success', 'Product added successfully');
    res.redirect('/admin/products');
  }

  async edit(req, res) {
    const product = await Product.findById(req.params.id);
    const categories = await Category.find({ isDeleted: false });

    res.render('admin/products/edit', { product, categories });
  }

  async update(req, res) {
    const product = await Product.findById(req.params.id);

    let image = product.image;
    if (req.file) {
      deleteFile(product.image);
      image = req.file.filename;
    }

    await Product.findByIdAndUpdate(req.params.id, {
      name: req.body.name,
      slug: slugify(req.body.name),
      category: req.body.category,
      description: req.body.description,
      image
    });

    req.flash('success', 'Product updated successfully');
    res.redirect('/admin/products');
  }

  async delete(req, res) {
    const product = await Product.findById(req.params.id);
    deleteFile(product.image);

    await Product.findByIdAndUpdate(req.params.id, { isDeleted: true });

    req.flash('success', 'Product deleted');
    res.redirect('/admin/products');
  }
}

module.exports = new AdminProductController();
