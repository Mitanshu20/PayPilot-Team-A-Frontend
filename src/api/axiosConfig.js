import axios from 'axios';

const axiosInstance = axios.create({
  baseURL: 'http://localhost:8000/reminders',
  headers: {
    'Content-Type': 'application/json',
  },
});

export default axiosInstance;
