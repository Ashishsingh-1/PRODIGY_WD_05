import axios from 'axios';

// Backend URL (Make sure backend is running on port 5000)
const API = axios.create({ baseURL: 'http://localhost:5000/api' });

export const fetchPosts = () => API.get('/posts');
export const createPost = (newPost) => API.post('/posts', newPost);
export const likePost = (id) => API.put(`/posts/like/${id}`);
export const commentPost = (id, text) => API.post(`/posts/comment/${id}`, { text });
export const deletePost = (id) => API.delete(`/posts/${id}`);
export const updatePost = (id, updatedData) => API.put(`/posts/${id}`, updatedData);