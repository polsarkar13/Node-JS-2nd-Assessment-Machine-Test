const express = require('express')
const router= express.Router();
const upload = require('../helper/imageUpload');


const AdminController = require('../controller/AdminController');
const category = require('../controller/AdminCategoryController');
const product = require('../controller/AdminProductController');


router.get('/admin', AdminController.dashboard);

// categories
router.get('/admin/categories', category.index);
router.get('/admin/categories/create', category.create);
router.post('/admin/categories', category.store);
router.get('/admin/categories/:id/edit', category.edit);
router.post('/admin/categories/:id', category.update);
router.get('/admin/categories/:id/delete', category.delete);


// products
router.get('/admin/products', product.index);
router.get('/admin/products/create', product.create);
router.post('/admin/products', upload.single('image'), product.store);
router.get('/admin/products/:id/edit', product.edit);
router.post('/admin/products/:id', upload.single('image'), product.update);
router.get('/admin/products/:id/delete', product.delete);



module.exports = router;

