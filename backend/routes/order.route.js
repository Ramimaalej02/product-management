const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const apiContext = require('../middleware/apiContext');
const orderController = require('../controllers/orderController');
const apiController = require('../controllers/apiController');

router.use(auth);
router.use(apiContext);
router.get('/monthly', async (req, res) => {
  try {
    const orders = await req.apiService.model.findAll({
      attributes: [
        [req.apiService.model.sequelize.fn('DATE_FORMAT', 
         req.apiService.model.sequelize.col('order_date'), '%Y-%m'), 'month'],
        [req.apiService.model.sequelize.fn('COUNT', '*'), 'count']
      ],
      group: ['month'],
      order: [['month', 'ASC']]
    });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
router.post('/', orderController.createOrder);
router.get('/', orderController.getAllOrders);
router.put('/:id/status', orderController.updateStatus);
router.delete('/:id', apiController.delete);
router.get('/:id', apiController.getOne);



module.exports = router;