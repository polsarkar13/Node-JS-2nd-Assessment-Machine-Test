const Category = require('../models/Category');
const slugify = require('../utils/slugify');

class AdminCategoryController {

  async index(req, res) {
    const categories = await Category.find({ isDeleted: false });
    res.render('admin/categories/index', { categories });
  }

  async create(req, res) {
    res.render('admin/categories/create');
  }

  async store(req, res) {
    await Category.create({
      name: req.body.name,
      slug: slugify(req.body.name)
    });

    req.flash('success', 'Category added successfully');
    res.redirect('/admin/categories');
  }

  async edit(req, res) {
    const category = await Category.findById(req.params.id);
    res.render('admin/categories/edit', { category });
  }

  async update(req, res) {
    await Category.findByIdAndUpdate(req.params.id, {
      name: req.body.name,
      slug: slugify(req.body.name)
    });

    req.flash('success', 'Category updated successfully');
    res.redirect('/admin/categories');
  }

  async delete(req, res) {
    await Category.findByIdAndUpdate(req.params.id, { isDeleted: true });
    req.flash('success', 'Category deleted');
    res.redirect('/admin/categories');
  }
}

module.exports = new AdminCategoryController();
