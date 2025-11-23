import axios from 'axios'

// Base URL API
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

// Axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Response interceptor
api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    console.error('API Error:', error)
    return Promise.reject(error)
  }
)

// ---------------------------
// API Penjualan
// ---------------------------
export const penjualanAPI = {
  getAll: (params) => api.get('/penjualan', { params }),
  getById: (id) => api.get(`/penjualan/${id}`),
  getStats: () => api.get('/penjualan/stats'),
  getFilters: () => api.get('/penjualan/filters'),
}

// ---------------------------
// Wrapper functions untuk komponen
// ---------------------------
export const getAllPenjualan = (params) => penjualanAPI.getAll(params)
export const getPenjualanById = (id) => penjualanAPI.getById(id)
export const getPenjualanStats = () => penjualanAPI.getStats()
export const getFilterOptions = () => penjualanAPI.getFilters()

// ---------------------------
// Formatter functions
// ---------------------------
export const formatCurrency = (number) =>
  new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(number)

export const formatNumber = (number) => new Intl.NumberFormat('id-ID').format(number)

export const formatDate = (dateStr) => {
  const date = new Date(dateStr)
  return date.toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' })
}

// Default export
export default api
