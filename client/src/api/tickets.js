import { api } from "./axios";

export const listDepartmentsApi = () => api.get("/departments");

export const myTicketsApi = () => api.get("/tickets/me");
export const createTicketApi = (data) => api.post("/tickets", data);
export const ticketDetailsApi = (id) => api.get(`/tickets/${id}`); // returns {ticket, comments}
export const addCommentApi = (id, body) => api.post(`/tickets/${id}/comments`, { body });

// Agent/Admin:
export const updateStatusApi = (id, status) => api.patch(`/tickets/${id}/status`, { status });
export const assignTicketApi = (id, assignedTo) => api.patch(`/tickets/${id}/assign`, { assignedTo });
