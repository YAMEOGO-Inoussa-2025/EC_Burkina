import { SITE_CONFIG } from '../config/siteConfig';

export function buildWhatsAppUrl(customMessage?: string): string {
  const message = customMessage || SITE_CONFIG.contact.whatsapp.defaultMessage;
  return `https://wa.me/${SITE_CONFIG.contact.whatsapp.numberE164}?text=${encodeURIComponent(message)}`;
}

export function buildMailtoUrl(subject?: string): string {
  const base = `mailto:${SITE_CONFIG.contact.email}`;
  if (!subject) return base;
  return `${base}?subject=${encodeURIComponent(subject)}`;
}
