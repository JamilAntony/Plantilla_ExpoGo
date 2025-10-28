// src/api/axiosInstance.ts
import axios, { AxiosInstance, InternalAxiosRequestConfig } from 'axios';

const API_BASE = 'http://192.168.1.10:8000'; // o tu IP local / dominio

const axiosInstance: AxiosInstance = axios.create({
  baseURL: API_BASE,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json'
  }
});

// interceptor para añadir token JWT (si lo usas)
axiosInstance.interceptors.request.use(async (config: InternalAxiosRequestConfig) : Promise<InternalAxiosRequestConfig> => {
  // ejemplo: traer token de AsyncStorage
  // const token = await AsyncStorage.getItem('token');
  // if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
}, (error: unknown) => Promise.reject(error instanceof Error ? error : new Error(String(error))));

export default axiosInstance;
