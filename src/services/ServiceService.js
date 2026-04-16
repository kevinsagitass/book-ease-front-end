import api from "../config/api";

export const getAllService = async (params) => {
  const result = await api.get(`/services`, { params });
  return result.data;
};
