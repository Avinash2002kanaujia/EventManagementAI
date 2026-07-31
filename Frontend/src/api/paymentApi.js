import api from "./axios";

// Create payment in database
export const createPayment = async (payment) => {
  const response = await api.post("/Payment", payment);
  return response.data;
};

// Create Stripe Payment Intent
export const createPaymentIntent = async (amount) => {
  const response = await api.post(
    `/Stripe/create-payment-intent?amount=${amount}`
  );
  return response.data;
};

// Get payment by ID
export const getPaymentById = async (id) => {
  const response = await api.get(`/Payment/${id}`);
  return response.data;
};

// Confirm payment after Stripe success
export const confirmPayment = async (id) => {
  const response = await api.put(`/Payment/${id}/confirm`);
  return response.data;
};