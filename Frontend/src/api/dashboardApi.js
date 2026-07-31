import api from "./axios";

// ===============================
// GET MY BOOKINGS
// ===============================
export const getBookings = async () => {
  const response = await api.get("/Booking/my-bookings");
  return response.data;
};

// ===============================
// GET MY PAYMENTS
// ===============================
export const getPayments = async () => {
  const response = await api.get("/Payment/my-payments");
  return response.data;
};

// ===============================
// GET ALL TICKETS
// ===============================
export const getTickets = async () => {
  const response = await api.get("/Ticket");
  return response.data;
};