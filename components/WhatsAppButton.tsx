import { site, whatsappUrl } from '@/lib/site';
import { WhatsApp } from './Icon';

/**
 * Floating chat button, mounted once in the layout so every page offers it.
 * wa.me opens WhatsApp Web on desktop and the app on mobile.
 */
export function WhatsAppButton() {
  return (
    <a
      href={whatsappUrl()}
      target="_blank"
      rel="noreferrer noopener"
      aria-label={`Chat with ${site.shortName} on WhatsApp`}
      className="group fixed right-5 bottom-5 z-40 flex items-center gap-2.5 rounded-full bg-[#25D366] py-3.5 pr-4 pl-3.5 text-white shadow-[0_10px_30px_-8px_rgba(37,211,102,0.65)] transition-all duration-300 hover:bg-[#1fb855] hover:shadow-[0_14px_36px_-8px_rgba(37,211,102,0.8)] sm:right-7 sm:bottom-7"
    >
      <WhatsApp className="h-6 w-6 shrink-0" />
      <span className="hidden text-sm font-semibold whitespace-nowrap sm:block">
        Chat on WhatsApp
      </span>
    </a>
  );
}
