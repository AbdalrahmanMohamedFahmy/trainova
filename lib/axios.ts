import axios from "axios";

const axiosInstance = axios.create({
  baseURL: "https://trainovadevelopmentv2.runasp.net",
  headers: {
    Accept: "*/*",
  },
});

// Request Interceptor: يحقن التوكن في كل ريكوست
axiosInstance.interceptors.request.use((config) => {
  const token =
    typeof window !== "undefined" ? localStorage.getItem("token") : null;

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

// Response Interceptor: لو التوكن خلص (401)، مسح التوكن وروح للوجين
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      if (typeof window !== "undefined") {
        localStorage.removeItem("token");
        window.location.href = "/login"; // عدّل المسار ده حسب صفحة اللوجين عندك
      }
    }
    return Promise.reject(error);
  }
);

export default axiosInstance;