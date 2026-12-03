export const BASE_URL = "http://localhost:8000";
export const API_URL = `${BASE_URL}/api`;

export const obtenerUrlImagen = (url) => {
  if (!url) return null;
  if (url.startsWith("http")) return url;
  return `${BASE_URL}${url}`;
};