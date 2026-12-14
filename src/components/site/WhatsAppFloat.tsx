import { WHATSAPP_DEMO_URL } from "@/config/contactConfig";

export function WhatsAppIcon({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M16.004 3.2c-7.058 0-12.8 5.742-12.8 12.8 0 2.256.592 4.462 1.716 6.404L3.1 29.054l6.82-1.788a12.74 12.74 0 0 0 6.084 1.542h.006c7.056 0 12.796-5.742 12.796-12.8 0-3.42-1.332-6.634-3.75-9.052A12.716 12.716 0 0 0 16.004 3.2Zm7.454 18.174c-.314.886-1.832 1.694-2.548 1.802-.652.098-1.476.14-2.382-.148-.55-.176-1.254-.41-2.156-.802-3.794-1.638-6.272-5.456-6.462-5.708-.19-.252-1.542-2.052-1.542-3.914 0-1.862.976-2.778 1.322-3.156.346-.378.756-.472 1.008-.472.252 0 .504.002.724.014.232.012.544-.088.85.648.314.756 1.07 2.618 1.164 2.808.094.19.158.41.032.662-.126.252-.19.41-.378.63-.19.22-.398.492-.568.662-.19.188-.388.392-.166.77.22.378.98 1.616 2.104 2.618 1.446 1.288 2.664 1.688 3.042 1.878.378.188.598.158.818-.094.22-.252.944-1.102 1.196-1.48.252-.378.504-.314.85-.188.346.126 2.204 1.04 2.582 1.228.378.19.63.284.724.442.094.156.094.912-.22 1.798Z" />
    </svg>
  );
}

export function WhatsAppFloat() {
  return (
    <a
      href={WHATSAPP_DEMO_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escribir por WhatsApp a Sitecorp (+53 5608 7639)"
      title="Escribir por WhatsApp (+53 5608 7639)"
      className="fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-lift transition-all duration-200 hover:scale-105 hover:bg-[#1ebe5d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2 sm:bottom-6 sm:right-6"
    >
      <WhatsAppIcon className="h-7 w-7" />
    </a>
  );
}
