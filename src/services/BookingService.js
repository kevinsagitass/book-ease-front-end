import api from "../config/api";

export const createBooking = async (booking) => {
  const result = await api.post("/bookings", booking);
  return result.data;
};

export const getBookings = async (params) => {
  const result = await api.get(`/bookings/`, { params });
  return result.data;
};

export const getBookingById = async (id) => {
  const result = await api.get(`/bookings/${id}`);
  return result.data;
};

export const cancelBooking = async (id) => {
  const result = await api.patch(`/bookings/${id}/cancel`);
  return result.data;
};

export const getBookingStat = async () => {
  const result = await api.get(`/bookings/stats`);
  return result.data;
};
