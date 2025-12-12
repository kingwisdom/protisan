import api from "./authService";


export const fetchUserProfile = async (id: number) => {
    const { data } = await api.get(`/users/${id}`);
    return data;
};

export const fetchMe = async () => {
    const { data } = await api.get('/me');
    return data;
};

export const updateProfile = async (formData: FormData) => {
    const { data } = await api.post('/me', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
    });
    return data;
};
