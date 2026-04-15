const express  = require('express');
const router   = express.Router();
const { createOrder, verifyPayment, checkout } = require('../controllers/paymentController');
const { protect } = require('../middleware/auth');

// Razorpay: step 1 – create order (frontend gets orderId + keyId)
router.post('/create-order', protect, createOrder);

// Razorpay: step 2 – verify signature after payment success → enroll student
router.post('/verify',       protect, verifyPayment);

// Free-course / legacy checkout
router.post('/checkout',     protect, checkout);

module.exports = router;