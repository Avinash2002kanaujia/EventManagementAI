import api from "./axios";

export const registerUser = async (userData) => {
  const response = await api.post("/Auth/register", userData);
  return response.data;
};

export const loginUser = async (loginData) => {
  const response = await api.post("/Auth/login", loginData);
  return response.data;
};

export const getCurrentUser = async () => {
  const response = await api.get("/Auth/me");
  return response.data;
};
