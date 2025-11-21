import React, { useState } from 'react';
import type { FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { Input } from '../components/Input';
import { Select } from '../components/Select';
import { Textarea } from '../components/Textarea';
import { ApiService } from './services/api.service';
import type { BookingFormData } from './types/booking.types';

interface FormErrors {
  [key: string]: string;
}

export const BookingForm: React.FC = () => {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string>('');
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const [formData, setFormData] = useState<BookingFormData>({
    fullName: '',
    email: '',
    phone: '',
    checkInDate: '',
    checkOutDate: '',
    numberOfGuests: 1,
    roomType: '',
    specialRequests: '',
    totalAmount: 0
  });

  const [errors, setErrors] = useState<FormErrors>({});

  const roomOptions = [
    { value: 'deluxe', label: 'Deluxe Room - ₹5,000/night' },
    { value: 'suite', label: 'Suite - ₹8,000/night' },
    { value: 'villa', label: 'Villa - ₹15,000/night' },
    { value: 'cottage', label: 'Cottage - ₹12,000/night' }
  ];

  const roomPrices: { [key: string]: number } = {
    deluxe: 5000,
    suite: 8000,
    villa: 15000,
    cottage: 12000
  };

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.fullName.trim() || formData.fullName.length < 2) {
      newErrors.fullName = 'Name must be at least 2 characters';
    }

    const emailRegex = /^\S+@\S+\.\S+$/;
    if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    const phoneRegex = /^[0-9]{10,15}$/;
    if (!phoneRegex.test(formData.phone.replace(/[^0-9]/g, ''))) {
      newErrors.phone = 'Please enter a valid 10-15 digit phone number';
    }

    if (!formData.checkInDate) {
      newErrors.checkInDate = 'Check-in date is required';
    } else if (new Date(formData.checkInDate) <= new Date()) {
      newErrors.checkInDate = 'Check-in date must be in the future';
    }

    if (!formData.checkOutDate) {
      newErrors.checkOutDate = 'Check-out date is required';
    } else if (new Date(formData.checkOutDate) <= new Date(formData.checkInDate)) {
      newErrors.checkOutDate = 'Check-out must be after check-in';
    }

    if (formData.numberOfGuests < 1 || formData.numberOfGuests > 20) {
      newErrors.numberOfGuests = 'Guests must be between 1 and 20';
    }

    if (!formData.roomType) {
      newErrors.roomType = 'Please select a room type';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const calculateTotalAmount = (
    roomType: string,
    checkIn: string,
    checkOut: string
  ): number => {
    if (!roomType || !checkIn || !checkOut) return 0;

    const nights = Math.ceil(
      (new Date(checkOut).getTime() - new Date(checkIn).getTime()) / (1000 * 60 * 60 * 24)
    );

    return nights > 0 ? nights * roomPrices[roomType] : 0;
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;

    setFormData((prev: any) => {
      const updated = { ...prev, [name]: value };

      if (name === 'roomType' || name === 'checkInDate' || name === 'checkOutDate') {
        updated.totalAmount = calculateTotalAmount(
          updated.roomType,
          updated.checkInDate,
          updated.checkOutDate
        );
      }

      return updated;
    });

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitError('');
    setSubmitSuccess(false);

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await ApiService.createBooking(formData);

      if (response.success) {
        setSubmitSuccess(true);
        setFormData({
          fullName: '',
          email: '',
          phone: '',
          checkInDate: '',
          checkOutDate: '',
          numberOfGuests: 1,
          roomType: '',
          specialRequests: '',
          totalAmount: 0
        });

      }
    } catch (error: any) {
      setSubmitError(error.message || 'Failed to create booking. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const getTodayDate = (): string => {
    return new Date().toISOString().split('T')[0];
  };

  return (
    <div className="min-h-screen bg-background py-6 px-4 sm:py-8 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-6 sm:mb-8">
          <h1 className="text-primary mb-2">Resort Booking</h1>
          <p className="text-neutral-dark text-base sm:text-lg">
            Book your perfect getaway with us
          </p>
        </div>

        <div className="bg-neutral-white rounded-2xl shadow-lg p-4 sm:p-6 md:p-8 lg:p-10">
          {submitSuccess && (
            <div className="mb-6 p-4 bg-green-100 border-2 border-green-500 rounded-lg text-green-700">
              ✓ Booking created successfully! Redirecting to bookings list...
            </div>
          )}

          {submitError && (
            <div className="mb-6 p-4 bg-red-100 border-2 border-red-500 rounded-lg text-red-700">
              ✗ {submitError}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
              <Input
                label="Full Name"
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleInputChange}
                error={errors.fullName}
                required
                placeholder="John Doe"
              />

              <Input
                label="Email Address"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                error={errors.email}
                required
                placeholder="john@example.com"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
              <Input
                label="Phone Number"
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                error={errors.phone}
                required
                placeholder="9876543210"
              />

              <Input
                label="Number of Guests"
                type="number"
                name="numberOfGuests"
                value={formData.numberOfGuests}
                onChange={handleInputChange}
                error={errors.numberOfGuests}
                required
                min={1}
                max={20}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
              <Input
                label="Check-in Date"
                type="date"
                name="checkInDate"
                value={formData.checkInDate}
                onChange={handleInputChange}
                error={errors.checkInDate}
                required
                min={getTodayDate()}
              />

              <Input
                label="Check-out Date"
                type="date"
                name="checkOutDate"
                value={formData.checkOutDate}
                onChange={handleInputChange}
                error={errors.checkOutDate}
                required
                min={formData.checkInDate || getTodayDate()}
              />
            </div>

            <Select
              label="Room Type"
              name="roomType"
              value={formData.roomType}
              onChange={handleInputChange}
              options={roomOptions}
              error={errors.roomType}
              required
            />

            {formData.totalAmount > 0 && (
              <div className="bg-secondary bg-opacity-20 border-2 border-secondary rounded-lg p-4">
                <p className="text-lg font-semibold text-primary">
                  Total Amount: ₹{formData.totalAmount.toLocaleString('en-IN')}
                </p>
                <p className="text-sm text-neutral-dark mt-1">
                  {Math.ceil(
                    (new Date(formData.checkOutDate).getTime() -
                      new Date(formData.checkInDate).getTime()) /
                      (1000 * 60 * 60 * 24)
                  )}{' '}
                  night(s) × ₹{roomPrices[formData.roomType]?.toLocaleString('en-IN')}/night
                </p>
              </div>
            )}

            <Textarea
              label="Special Requests"
              name="specialRequests"
              value={formData.specialRequests}
              onChange={handleInputChange}
              placeholder="Any special requirements or requests..."
              rows={4}
              maxLength={500}
            />

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-4">
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex-1 bg-primary text-neutral-white py-3 sm:py-4 px-6 rounded-lg font-semibold text-base sm:text-lg transition-all duration-200 hover:bg-opacity-90 focus:outline-none focus:ring-4 focus:ring-secondary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Submitting...' : 'Book Now'}
              </button>

              <button
                type="button"
                onClick={() => navigate('/admin/bookings')}
                className="flex-1 bg-neutral-light text-primary border-2 border-primary py-3 sm:py-4 px-6 rounded-lg font-semibold text-base sm:text-lg transition-all duration-200 hover:bg-primary hover:text-neutral-white focus:outline-none focus:ring-4 focus:ring-secondary"
              >
                View Bookings
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
