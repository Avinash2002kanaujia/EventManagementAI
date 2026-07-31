import api from "./axios";

export const getAllEvents = async () => {
  const response = await api.get("/Event");
  return response.data;
};

export const getEventById = async (id) => {
  const response = await api.get(`/Event/${id}`);
  return response.data;
};
