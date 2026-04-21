import api from "../config/api";

export const getDashboard = async () => {
  const result = await api.get("/admin/dashboard");
  return result.data;
};

export const getBookings = async (params) => {
  const result = await api.get("/admin/bookings", { params });
  return result.data;
};

export const updateBooking = async (id, newStatus) => {
  const result = await api.patch(`/admin/bookings/${id}/status`, {
    status: newStatus,
  });
  return result.data;
};

export const createService = async (service) => {
  const result = await api.post(`/admin/services`, service);
  return result.data;
};

export const updateService = async (id, service) => {
  const result = await api.put(`/admin/services/${id}`, service);
  return result.data;
};

export const deleteService = async (id) => {
  const result = await api.delete(`/admin/services/${id}`);
  return result.data;
};

export const getUsers = async (params) => {
  const result = await api.get(`/admin/users`, { params });
  return result.data;
};
