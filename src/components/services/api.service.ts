import type { BookingFormData, Booking, ApiResponse } from '../types/booking.types';

const API_BASE_URL = 'https://resortbooking-2-1p22.onrender.com/api';

export class ApiService {
  private static async handleResponse<T>(response: Response): Promise<ApiResponse<T>> {
    const data = await response.json();
    
    if (!response.ok) {
      throw new Error(data.message || 'An error occurred');
    }
    
    return data;
  }

  static async createBooking(bookingData: BookingFormData): Promise<ApiResponse<Booking>> {
    const response = await fetch(`${API_BASE_URL}/bookings`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(bookingData),
    });
    
    return this.handleResponse<Booking>(response);
  }

  static async getAllBookings(): Promise<ApiResponse<Booking[]>> {
    const response = await fetch(`${API_BASE_URL}/bookings`);
    return this.handleResponse<Booking[]>(response);
  }

}
