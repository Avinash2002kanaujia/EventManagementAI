import api from "./axios";

// ===============================
// CREATE BOOKING
// ===============================
export const createBooking = async (booking) => {
  const response = await api.post("/Booking", booking);
  return response.data;
};

// ===============================
// GET MY BOOKINGS
// ===============================
export const getMyBookings = async () => {
  const response = await api.get("/Booking/my-bookings");
  return response.data;
};

// ===============================
// GET BOOKING BY ID
// ===============================
export const getBookingById = async (id) => {
  const response = await api.get(`/Booking/${id}`);
  return response.data;
};

// ===============================
// DELETE BOOKING
// ===============================
export const deleteBooking = async (id) => {
  const response = await api.delete(`/Booking/${id}`);
  return response.data;
};