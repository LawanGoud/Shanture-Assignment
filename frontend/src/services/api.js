import axios from 'axios';
// Use relative base; Vite proxy forwards '/api' to backend :4000
const api = axios.create({ baseURL: '/api' });
export default api;
