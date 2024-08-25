const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const authMiddleware = require('../middleware/auth');

router.post('/signup', authController.signup);
router.post('/signin', authController.signin);
router.post('/check-user', authController.checkUser);
router.get('/user/businessName', authMiddleware, authController.getBusinessName);

module.exports = router;
