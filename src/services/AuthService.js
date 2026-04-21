import api from "../config/api";

export const registerUser = async (user) => {
  const result = await api.post("/auth/register", user);
  return result.data;
};

export const loginUser = async (email, password) => {
  const result = await api.post("/auth/login", { email, password });
  return result.data;
};

export const getMe = async () => {
  const result = await api.get("/auth/me");
  return result.data;
};
