import axios from 'axios';

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5001',
});


api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('auth_token'); // Lấy token đã lưu
    
    if (token) {
      config.headers['X-Auth-Token'] = token; // Gắn vào header
    } else {
      console.warn('Không tìm thấy token!');
    }
    
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Xử lý response - tự động logout nếu token hết hạn
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      console.error('Token hết hạn hoặc không hợp lệ');
      // Có thể redirect về login
      // localStorage.clear();
      // window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default api;
