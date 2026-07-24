import axios from 'axios';

// Create axios instance
const API = axios.create({
   baseURL: import.meta.env.VITE_API_URL,
    timeout: 5000,
    headers: {
        'Content-Type': 'application/json'
    }
});

//  Request interceptor (future: auth tokens, tracing, etc.)
API.interceptors.request.use(
    (config) => {
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

//  Response interceptor (centralized error handling)
API.interceptors.response.use(
    (response) => response,
    (error) => {
        let message = 'Something went wrong';

        if (error.response) {
            message = error.response.data?.error || message;
        } else if (error.request) {
            message = 'No response from server';
        } else {
            message = error.message;
        }

        return Promise.reject(new Error(message));
    }
);


// API METHODS

// Create short URL
export const createShortUrl = async (payload) => {
    const res = await API.post('/shorten', payload);
    return res.data.data;
};

// Get analytics
export const fetchAnalytics = async (shortCode) => {
    const res = await API.get(`/analytics/${shortCode}`);
    return res.data.data;
};

// Delete URL
export const removeUrl = async (shortCode) => {
    const res = await API.delete(`/${shortCode}`);
    return res.data.data;
};


export default API;