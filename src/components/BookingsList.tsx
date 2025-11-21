import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ApiService } from './services/api.service';
import type { Booking } from './types/booking.types';

export const BookingsList: React.FC = () => {
  const navigate = useNavigate();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>('');

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      setLoading(true);
      const response = await ApiService.getAllBookings();
      if (response.success && response.data) {
        setBookings(response.data);
      }
    } catch (err: any) {
      setError(err.message || 'Failed to fetch bookings');
    } finally {
      setLoading(false);
    }
  };


  const getStatusColor = (status: string): string => {
    switch (status) {
      case 'confirmed':
        return 'bg-green-100 text-green-800 border-green-300';
      case 'cancelled':
        return 'bg-red-100 text-red-800 border-red-300';
      default:
        return 'bg-yellow-100 text-yellow-800 border-yellow-300';
    }
  };

  const formatDate = (dateString: string): string => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-primary mx-auto"></div>
          <p className="mt-4 text-neutral-dark text-base sm:text-lg">Loading bookings...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background py-6 px-4 sm:py-8 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 sm:mb-8">
          <div>
            <h1 className="text-primary mb-2">All Bookings</h1>
            <p className="text-neutral-dark text-base sm:text-lg">
              Total Bookings: <span className="font-semibold">{bookings.length}</span>
            </p>
          </div>
         
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-100 border-2 border-red-500 rounded-lg text-red-700">
            ✗ {error}
          </div>
        )}

        {bookings.length === 0 ? (
          <div className="bg-neutral-white rounded-2xl shadow-lg p-8 sm:p-12 text-center">
            <svg
              className="w-16 h-16 sm:w-20 sm:h-20 mx-auto mb-4 text-gray-300"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
              />
            </svg>
            <p className="text-neutral-dark text-lg mb-4">No bookings found</p>
            <button
              onClick={() => navigate('/')}
              className="bg-primary text-neutral-white py-3 px-6 rounded-lg font-semibold transition-all duration-200 hover:bg-opacity-90"
            >
              Create First Booking
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
            {bookings.map((booking) => (
              <div
                key={booking._id}
                className="bg-neutral-white rounded-xl shadow-md p-4 sm:p-6 hover:shadow-xl transition-shadow duration-200"
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-1 min-w-0">
                    <h3 className="text-primary mb-1 truncate">{booking.fullName}</h3>
                    <p className="text-sm text-neutral-dark truncate">{booking.email}</p>
                  </div>
                  <span
                    className={`ml-2 px-3 py-1 rounded-full text-xs font-semibold border-2 whitespace-nowrap ${getStatusColor(
                      booking.status
                    )}`}
                  >
                    {booking.status.toUpperCase()}
                  </span>
                </div>

                <div className="space-y-2 sm:space-y-3 mb-4">
                  <div className="flex items-start sm:items-center gap-2">
                    <span className="text-sm font-medium text-neutral-dark w-24 sm:w-32 flex-shrink-0">
                      Phone:
                    </span>
                    <span className="text-sm text-neutral-dark break-all">{booking.phone}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-neutral-dark w-24 sm:w-32 flex-shrink-0">
                      Room Type:
                    </span>
                    <span className="text-sm text-neutral-dark capitalize">
                      {booking.roomType}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-neutral-dark w-24 sm:w-32 flex-shrink-0">
                      Check-in:
                    </span>
                    <span className="text-sm text-neutral-dark">
                      {formatDate(booking.checkInDate)}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-neutral-dark w-24 sm:w-32 flex-shrink-0">
                      Check-out:
                    </span>
                    <span className="text-sm text-neutral-dark">
                      {formatDate(booking.checkOutDate)}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-neutral-dark w-24 sm:w-32 flex-shrink-0">
                      Guests:
                    </span>
                    <span className="text-sm text-neutral-dark">
                      {booking.numberOfGuests}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-neutral-dark w-24 sm:w-32 flex-shrink-0">
                      Total Amount:
                    </span>
                    <span className="text-sm font-semibold text-accent">
                      ₹{booking.totalAmount.toLocaleString('en-IN')}
                    </span>
                  </div>

                  {booking.specialRequests && (
                    <div className="pt-2 border-t border-gray-200">
                      <span className="text-sm font-medium text-neutral-dark block mb-1">
                        Special Requests:
                      </span>
                      <p className="text-sm text-neutral-dark italic">
                        {booking.specialRequests}
                      </p>
                    </div>
                  )}
                </div>

               
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
