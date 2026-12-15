import { useQuery } from "@tanstack/react-query";
import {
  getSettings,
  getCategories,
  getHeroSlides,
  getTestimonials,
  getClients,
  getFaqs,
  getBlogPosts,
} from "../api/public";

export const useSettings = () =>
  useQuery({ queryKey: ["settings"], queryFn: getSettings, staleTime: 5 * 60 * 1000 });

export const useCategories = () =>
  useQuery({ queryKey: ["categories"], queryFn: getCategories, staleTime: 5 * 60 * 1000 });

export const useHeroSlides = () =>
  useQuery({ queryKey: ["hero-slides"], queryFn: getHeroSlides });

export const useTestimonials = () =>
  useQuery({ queryKey: ["testimonials"], queryFn: getTestimonials });

export const useClients = () => useQuery({ queryKey: ["clients"], queryFn: getClients });

export const useFaqs = () => useQuery({ queryKey: ["faqs"], queryFn: getFaqs });

export const useBlogPosts = () => useQuery({ queryKey: ["blog"], queryFn: getBlogPosts });
