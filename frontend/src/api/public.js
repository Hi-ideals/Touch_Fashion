import { api } from "./client";

export const getSettings = () => api.get("/settings").then((r) => r.data);

export const getCategories = () => api.get("/categories").then((r) => r.data);

export const getCategory = (slug) => api.get(`/categories/${slug}`).then((r) => r.data);

export const getProductsByCategory = (categorySlug) =>
  api.get(`/products/${categorySlug}`).then((r) => r.data);

export const getProduct = (categorySlug, productSlug) =>
  api.get(`/products/${categorySlug}/${productSlug}`).then((r) => r.data);

export const getHeroSlides = () => api.get("/hero-slides").then((r) => r.data);

export const getTestimonials = () => api.get("/testimonials").then((r) => r.data);

export const getClients = () => api.get("/clients").then((r) => r.data);

export const getGallery = () => api.get("/gallery").then((r) => r.data);

export const getFaqs = () => api.get("/faqs").then((r) => r.data);

export const getPage = (key) =>
  api
    .get(`/pages/${key}`)
    .then((r) => r.data)
    .catch(() => null);

export const getBlogPosts = () => api.get("/blog").then((r) => r.data);

export const getBlogPost = (slug) => api.get(`/blog/${slug}`).then((r) => r.data);

export const submitEnquiry = (payload) => api.post("/enquiries", payload).then((r) => r.data);
