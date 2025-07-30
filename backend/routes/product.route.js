const express = require('express');
const router = express.Router();
const apiContext = require('../middleware/apiContext');
const productController = require('../controllers/productController');
const apiController = require('../controllers/apiController');

router.use(apiContext);

router.post('/', productController.addProduct);
router.get('/', productController.getAllProducts);
router.get('/search', productController.searchProducts);
router.get('/:id', apiController.getOne);
router.put('/:id', apiController.update);
router.delete('/:id', apiController.delete);

module.exports = router;