import express = require('express');
import { BookingController } from '../controllers/bookingController';

const router = express.Router();
const bookingController = new BookingController();

router.post('/bookings', bookingController.createBooking.bind(bookingController));
router.get('/bookings', bookingController.getAllBookings.bind(bookingController));

export = router;
