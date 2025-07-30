const express = require('express');
const router = express.Router();
const apiContext = require('../middleware/apiContext');
const apiController = require('../controllers/apiController');

router.use(apiContext);

router.post('/', apiController.create);
router.get('/', apiController.getAll);
router.get('/:id', apiController.getOne);
router.put('/:id', apiController.update);
router.delete('/:id', apiController.delete);

module.exports = router;