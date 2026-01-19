const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { isGuest } = require('../middleware/authMiddleware');

router.get('/login', isGuest, authController.getLoginPage);
router.post('/login', isGuest, authController.login);

router.get('/register', isGuest, authController.getRegisterPage);
router.post('/register', isGuest, authController.register);

router.get('/logout', authController.logout);

module.exports = router;
