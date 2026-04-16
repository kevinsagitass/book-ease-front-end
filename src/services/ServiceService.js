import api from "../config/api";

export const getAllService = async (params) => {
  const result = await api.get(`/services`, { params });
  return result.data;
};

export const getServiceById = async (id) => {
  const result = await api.get(`/services/${id}`);
  return result.data;
};
