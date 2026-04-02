import axios from 'axios';

const API = axios.create({ baseURL: '/api' });

export const createUser = (data) => API.post('/users', data);

export const getUsers = (params) => API.get('/users', { params });

export const deleteUser = (id) => API.delete(`/users/${id}`);