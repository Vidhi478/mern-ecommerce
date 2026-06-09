import axios from 'axios';

const api = axios.create({
  baseURL: 'https://mern-ecommerce-il24.onrender.com/api',
});

export default api;