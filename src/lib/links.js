import config from '../config.js';

const dest = () => {
  const { lat, lng, mapsQuery } = config.venue;
  return lat != null && lng != null ? `${lat},${lng}` : mapsQuery;
};

/** Keyless Google Maps embed (no API key or billing needed). */
export const mapEmbedUrl = () => `https://www.google.com/maps?q=${encodeURIComponent(dest())}&z=15&output=embed`;
/** Opens turn-by-turn directions from the visitor's current location (app on mobile, web on desktop). */
export const directionsUrl = () => `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(dest())}`;
/** Opens the place in Google Maps. */
export const openMapsUrl = () => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(dest())}`;

/**
 * Official click-to-chat link. wa.me opens the WhatsApp app on phones and
 * WhatsApp Web / Desktop on computers automatically. The guest presses Send.
 */
export function whatsappUrl(message) {
  const number = String(config.whatsappNumber).replace(/\D/g, '');
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
