import { api } from "./client";

export const login = (email, password) =>
  api.post("/admin/login", { email, password }).then((r) => r.data);

export const me = () => api.get("/admin/me").then((r) => r.data);

/** Generic CRUD helpers for the simple id-keyed admin resources. */
function resource(path) {
  return {
    list: (params) => api.get(`/admin/${path}`, { params }).then((r) => r.data),
    getOne: (id) => api.get(`/admin/${path}/${id}`).then((r) => r.data),
    create: (data) => api.post(`/admin/${path}`, data).then((r) => r.data),
    update: (id, data) => api.put(`/admin/${path}/${id}`, data).then((r) => r.data),
    remove: (id) => api.delete(`/admin/${path}/${id}`).then((r) => r.data),
  };
}

export const categoriesApi = resource("categories");
export const heroSlidesApi = resource("hero-slides");
export const testimonialsApi = resource("testimonials");
export const faqsApi = resource("faqs");
export const blogApi = resource("blog");

export const productsApi = {
  ...resource("products"),
  addImage: (id, data) => api.post(`/admin/products/${id}/images`, data).then((r) => r.data),
  removeImage: (id, imageId) =>
    api.delete(`/admin/products/${id}/images/${imageId}`).then((r) => r.data),

  downloadBulkImportTemplate: async () => {
    const res = await api.get("/admin/products/bulk-import/template", { responseType: "blob" });
    const url = window.URL.createObjectURL(res.data);
    const a = document.createElement("a");
    a.href = url;
    a.download = "product-bulk-import-template.xlsx";
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.URL.revokeObjectURL(url);
  },

  bulkImport: (excelFile, imageFiles) => {
    const form = new FormData();
    form.append("file", excelFile);
    [...(imageFiles || [])].forEach((f) => form.append("images", f));
    return api
      .post("/admin/products/bulk-import", form, { headers: { "Content-Type": "multipart/form-data" } })
      .then((r) => r.data);
  },
};

export const pagesApi = {
  list: () => api.get("/admin/pages").then((r) => r.data),
  getByKey: (key) => api.get(`/admin/pages/${key}`).then((r) => r.data),
  upsert: (key, data) => api.put(`/admin/pages/${key}`, data).then((r) => r.data),
  remove: (key) => api.delete(`/admin/pages/${key}`).then((r) => r.data),
};

export const settingsApi = {
  get: () => api.get("/admin/settings").then((r) => r.data),
  update: (data) => api.put("/admin/settings", data).then((r) => r.data),
};

export const enquiriesApi = {
  list: () => api.get("/admin/enquiries").then((r) => r.data),
  updateStatus: (id, status) =>
    api.put(`/admin/enquiries/${id}/status`, { status }).then((r) => r.data),
  remove: (id) => api.delete(`/admin/enquiries/${id}`).then((r) => r.data),
};

export const usersApi = {
  list: () => api.get("/admin/users").then((r) => r.data),
  create: (data) => api.post("/admin/users", data).then((r) => r.data),
  update: (id, data) => api.put(`/admin/users/${id}`, data).then((r) => r.data),
};

export const uploadApi = {
  single: (file) => {
    const form = new FormData();
    form.append("image", file);
    return api
      .post("/admin/upload", form, { headers: { "Content-Type": "multipart/form-data" } })
      .then((r) => r.data);
  },
  bulk: (files) => {
    const form = new FormData();
    [...files].forEach((f) => form.append("images", f));
    return api
      .post("/admin/upload/bulk", form, { headers: { "Content-Type": "multipart/form-data" } })
      .then((r) => r.data);
  },
};
