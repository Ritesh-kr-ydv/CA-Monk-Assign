import axios from 'axios';
import type { Blog } from '../types';

const api = axios.create({
    baseURL: 'http://localhost:3000',
});

export const getBlogs = async (): Promise<Blog[]> => {
    const response = await api.get('/blogs');
    return response.data;
};

export const getBlogById = async (id: string): Promise<Blog> => {
    const response = await api.get(`/blogs/${id}`);
    return response.data;
};

export const createBlog = async (blog: Omit<Blog, 'id'>): Promise<Blog> => {
    const response = await api.post('/blogs', blog);
    return response.data;
};
