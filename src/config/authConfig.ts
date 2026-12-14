/**
 * Configuración centralizada de conexión con la aplicación SiteCorp en producción
 */

export const APP_BASE_URL: string = (
  import.meta.env.VITE_APP_URL ||
  import.meta.env.VITE_SITECORP_APP_URL ||
  "https://app.sitecorp.cu"
).replace(/\/+$/, "");

export const DIRECT_LOGIN_URL: string = (
  import.meta.env.VITE_SITECORP_LOGIN_URL ||
  APP_BASE_URL
).trim();

export const DIRECT_LOGIN_ENABLED: boolean = true;
