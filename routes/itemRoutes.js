const express = require('express');
const router = express.Router();
const itemController = require('../controllers/itemController');
const { isAuthenticated } = require('../middleware/authMiddleware');

// All these routes require login
router.use(isAuthenticated);

router.get('/dashboard', itemController.getDashboard);

router.get('/lost', itemController.getReportLostPage);
router.post('/lost', itemController.reportLostItem);

router.get('/found', itemController.getReportFoundPage);
router.post('/found', itemController.reportFoundItem);

router.get('/items', itemController.getAllItems);

module.exports = router;
