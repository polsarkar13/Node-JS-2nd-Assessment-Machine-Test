const router = require('express').Router();
const shop = require('../controller/customerController');

router.get('/', shop.home);
router.get('/product/:slug', shop.detail);

module.exports = router;
