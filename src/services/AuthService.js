import api from "../config/api";

export const registerUser = async (user) => {
  const result = await api.post("/auth/register", user);
  return result.data;
};
