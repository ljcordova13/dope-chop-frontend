import { useState, useEffect } from 'react';
import { api, Booking } from '../lib/api';

export function useBookings() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    loadBookings();
  }, []);

  const loadBookings = async () => {
    setLoading(true);
    const data = await api.getBookings();
    setBookings(data);
    setLoading(false);
  };

  const createBooking = async (bookingData: Parameters<typeof api.createBooking>[0]) => {
    const res = await api.createBooking(bookingData);
    if (res.success) {
      loadBookings();
    }
    return res;
  };

  return {
    bookings,
    loading,
    createBooking,
    refreshBookings: loadBookings
  };
}
