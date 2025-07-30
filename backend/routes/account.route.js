const express = require('express');
const router = express.Router();
const authenticateToken = require('../middleware/authMiddleware');
const roleCheck = require('../middleware/roleCheck');
const apiContext = require('../middleware/apiContext');
const accountController = require('../controllers/accountController');
const apiController = require('../controllers/apiController');

router.use(apiContext);
router.get('/', (req, res) => {
  res.json({ message: "Welcome to accounts API" });
});

router.post('/register', accountController.register);
router.post('/login', accountController.login);

router.get('/dashboard', authenticateToken, accountController.getDashboard);
router.get('/adminDashboard', authenticateToken, roleCheck('admin'), accountController.getAdminDashboard);
router.delete('/admin/delete/:id', authenticateToken, apiController.delete);
router.put('/admin/update/:id', authenticateToken, apiController.update);


module.exports = router;
