import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getApiBaseUrl() {
  const url = process.env.NEXT_PUBLIC_API_URL;
  return url?.replace(/\/api$/, '');
}

export function resolveImageUrl(url?: string) {
  if (!url) return '';
  if (url.startsWith('http')) return url;
  if (url.startsWith('/api')) {
    return `${getApiBaseUrl()}${url}`;
  }
  return url;
}
