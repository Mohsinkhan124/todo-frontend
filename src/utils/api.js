import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const api = axios.create({
    baseURL: API_URL,
    headers: { 'Content-Type': 'application/json' },
});

// Create todo
export const createTodo = async (todoData) => {
    const res = await api.post('/createtodo', todoData);
    return res.data;
};

// Update todo
export const updateTodo = async (id, todoData) => {
    const res = await api.put(`/updatetodo/${id}`, todoData);
    return res.data;
};

// Delete todo
export const deleteTodo = async (id) => {
    const res = await api.delete(`/deletetodo/${id}`);
    return res.data;
};