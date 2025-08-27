import axios, { AxiosError, AxiosInstance } from "axios";
import { ENV } from "../../config/env";
import qs from "qs";

const api: AxiosInstance = axios.create({
    baseURL: ENV.NEWS_API_BASE_URL,
    timeout: 10000,
    headers: {
        "Content-Type": "application/json",
    },
    paramsSerializer: (params) =>
        qs.stringify(params, { arrayFormat: "repeat", skipNulls: true }),
});

// Request Interceptor (adds API key)
api.interceptors.request.use(
    (config) => {
        config.headers = {
            ...config.headers,
            "X-Api-Key": ENV.NEWS_API_KEY,
        };
        return config;
    },
    (error) => Promise.reject(error)
);

// Response Interceptor (error handling)
api.interceptors.response.use(
    (response) => response,
    (error: AxiosError) => {
        if (error.response) {
            console.error(
                `API Error: ${error.response.status} - ${error.response.statusText}`,
                error.response.data
            );
        } else {
            console.error("Network/Timeout Error", error.message);
        }
        return Promise.reject(error);
    }
);

export default api;
