/**
 * Configuración centralizada de contacto comercial y conexión con Google Forms
 */

export const CONTACT_EMAIL: string =
  import.meta.env.VITE_SITECORP_CONTACT_EMAIL || "sitecorprh+ventas@protonmail.com";

export const WHATSAPP_NUMBER_DISPLAY = "+53 5608 7639";
export const WHATSAPP_DIRECT_URL = "https://wa.me/5356087639";
export const WHATSAPP_DEMO_URL =
  "https://wa.me/5356087639?text=Hola%2C%20quiero%20una%20demostraci%C3%B3n%20de%20Sitecorp";

export const GOOGLE_FORM_SHORT_URL = "https://forms.gle/Y6zfrdpNnq9stBjs6";

export const GOOGLE_FORM_ID = "1FAIpQLScKL3IDjvzeJiPhbyrleKE68VJqLuezjaMHr8aRxUANOVczbQ";

export const GOOGLE_FORM_VIEW_URL: string = (
  import.meta.env.VITE_SITECORP_DEMO_FORM_URL ||
  `https://docs.google.com/forms/d/e/${GOOGLE_FORM_ID}/viewform`
).trim();

export const GOOGLE_FORM_RESPONSE_URL = `https://docs.google.com/forms/d/e/${GOOGLE_FORM_ID}/formResponse`;

export const GOOGLE_FORM_ENTRIES = {
  nombre: "entry.252411663",
  empresa: "entry.545589378",
  email: "entry.694825319",
  empleados: "entry.215461061",
  mensaje: "entry.1033627008",
} as const;

export const WORKER_COUNT_OPTIONS = [
  { value: "Menos de 50 empleados", label: "Menos de 50 empleados" },
  { value: "50 a 250 empleados", label: "50 a 250 empleados" },
  { value: "250 a 1000 empleados", label: "250 a 1.000 empleados" },
  { value: "Mas de 1000 empleados", label: "Más de 1.000 empleados" },
] as const;

export interface DemoFormPayload {
  nombre: string;
  empresa: string;
  email: string;
  telefono?: string;
  empleados: string;
  mensaje: string;
}

export async function submitToGoogleForms(payload: DemoFormPayload): Promise<boolean> {
  const formData = new URLSearchParams();
  const messageWithPhone = [
    payload.telefono?.trim() ? `Teléfono: ${payload.telefono.trim()}` : "",
    payload.mensaje.trim(),
  ]
    .filter(Boolean)
    .join(" | ");

  formData.append(GOOGLE_FORM_ENTRIES.nombre, payload.nombre.trim());
  formData.append(GOOGLE_FORM_ENTRIES.empresa, payload.empresa.trim());
  formData.append(GOOGLE_FORM_ENTRIES.email, payload.email.trim());
  formData.append(GOOGLE_FORM_ENTRIES.empleados, payload.empleados);
  formData.append(GOOGLE_FORM_ENTRIES.mensaje, messageWithPhone);

  try {
    await fetch(GOOGLE_FORM_RESPONSE_URL, {
      method: "POST",
      mode: "no-cors",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: formData.toString(),
    });
    return true;
  } catch {
    return false;
  }
}
