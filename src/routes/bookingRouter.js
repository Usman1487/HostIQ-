import express from 'express';
import bookingController from '../controllers/bookingController.js';
import protect from '../middleware/authMiddleware.js'


const router = express.Router();


router.post('/create', protect.authMiddleware, bookingController.createBooking);
router.get('/my-bookings', protect.authMiddleware, bookingController.getBookings);

export default router;