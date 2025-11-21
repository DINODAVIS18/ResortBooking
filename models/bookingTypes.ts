import mongoose = require('mongoose');

export interface IBooking extends mongoose.Document {
  fullName: string;
  email: string;
  phone: string;
  checkInDate: Date;
  checkOutDate: Date;
  numberOfGuests: number;
  roomType: string;
  specialRequests?: string;
  totalAmount: number;
  status: 'pending' | 'confirmed' | 'cancelled';
  createdAt: Date;
  updatedAt: Date;
}
