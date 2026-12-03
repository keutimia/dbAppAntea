export const BASE_URL = "http://localhost:8000";
export const API_URL = `${BASE_URL}/api`;

const IMAGENES_POR_DEFECTO = ["hortensia.jpg", "peonia.jpg", "convallaria.jpg"];

export const obtenerUrlImagen = (url) => {
  if (!url) return null;
  for (const img of IMAGENES_POR_DEFECTO) {
    if (url.endsWith(img)) return `/${img}`;
  }
  if (url.startsWith("http")) return url;
  return `${BASE_URL}${url}`;
};