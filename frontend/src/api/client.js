import axios from "axios";
import { showToast } from "../lib/toast";

const baseURL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

export const api = axios.create({ baseURL: `${baseURL}/api` });

const TOKEN_KEY = "tf_admin_token";

export function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function setToken(token) {
  if (token) localStorage.setItem(TOKEN_KEY, token);
  else localStorage.removeItem(TOKEN_KEY);
}

api.interceptors.request.use((config) => {
  const token = getToken();
  if (token && config.url?.startsWith("/admin")) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Every successful admin change confirms itself with a toast. Signing in and
// uploading a picture are not saves, and bulk import shows its own result list.
const TOAST_MESSAGES = {
  post: "Added successfully",
  put: "Saved successfully",
  patch: "Saved successfully",
  delete: "Deleted successfully",
};
const NO_TOAST = ["/admin/login", "/admin/upload", "/admin/products/bulk-import"];

api.interceptors.response.use((response) => {
  const { method, url = "" } = response.config;
  if (TOAST_MESSAGES[method] && url.startsWith("/admin") && !NO_TOAST.includes(url)) {
    showToast(TOAST_MESSAGES[method]);
  }
  return response;
});

export function imageUrl(path) {
  if (!path) return "";
  if (path.startsWith("http")) return path;
  return `${baseURL}${path}`;
}
