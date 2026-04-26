import api from "./api";


export const getAllUsers = async () => {
    const res = await api.get("/users");
    return res.data; 
}

export const getUser = async (id) => {
    const res = await api.get(`/users/${id}`);
    return res.data; 
}

export const updateUser = async (id, userData) => {
    const res = await api.put(`/users/${id}`, userData);
    return res.data; 
}

export const deleteUser = async (id) => {
    await api.delete(`/users/${id}`);  
}