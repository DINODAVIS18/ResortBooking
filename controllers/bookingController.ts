import { Request, Response } from 'express';
import mongoose = require('mongoose');
import Booking = require('../models/bookingModel');
import { IBooking } from '../models/bookingTypes';

export class BookingController {
  async createBooking(req: Request, res: Response): Promise<void> {
    try {
      const {
        fullName,
        email,
        phone,
        checkInDate,
        checkOutDate,
        numberOfGuests,
        roomType,
        specialRequests,
        totalAmount
      } = req.body;

      if (new Date(checkInDate) <= new Date()) {
        res.status(400).json({ success: false, message: 'Check-in date must be in the future' });
        return;
      }

      if (new Date(checkOutDate) <= new Date(checkInDate)) {
        res.status(400).json({ success: false, message: 'Check-out date must be after check-in date' });
        return;
      }

      const sanitizedData = {
        fullName: fullName.trim(),
        email: email.trim().toLowerCase(),
        phone: phone.trim(),
        checkInDate: new Date(checkInDate),
        checkOutDate: new Date(checkOutDate),
        numberOfGuests: parseInt(numberOfGuests, 10),
        roomType: roomType.toLowerCase(),
        specialRequests: specialRequests?.trim() || '',
        totalAmount: parseFloat(totalAmount),
        status: 'pending' as const
      };

      const newBooking: IBooking = new (Booking as mongoose.Model<IBooking>)(sanitizedData);
      const savedBooking = await newBooking.save();

      res.status(201).json({
        success: true,
        message: 'Booking created successfully',
        data: savedBooking
      });
    } catch (error: any) {
      if (error.name === 'ValidationError') {
        res.status(400).json({
          success: false,
          message: 'Validation error',
          errors: Object.values(error.errors).map((err: any) => err.message)
        });
      } else {
        res.status(500).json({
          success: false,
          message: 'Server error',
          error: error.message
        });
      }
    }
  }

  async getAllBookings(req: Request, res: Response): Promise<void> {
    try {
      const { status, sortBy = 'createdAt', order = 'desc' } = req.query;
      const filter: any = {};
      if (status) filter.status = status;

      const sortOptions: any = {};
      sortOptions[sortBy as string] = order === 'asc' ? 1 : -1;

      const bookings = await (Booking as mongoose.Model<IBooking>)
        .find(filter)
        .sort(sortOptions);

      res.status(200).json({
        success: true,
        count: bookings.length,
        data: bookings
      });
    } catch (error: any) {
      res.status(500).json({
        success: false,
        message: 'Server error',
        error: error.message
      });
    }
  }
}
