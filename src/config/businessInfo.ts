export const BUSINESS_INFO = {
  brandNameFr: 'Traiteur Dar Meknassia',
  brandNameShortFr: 'Dar Meknassia',
  brandNameEn: 'Dar Meknassia Catering',
  brandNameShortEn: 'Dar Meknassia',
  brandNameAr: 'دار مكناسية للتموين',
  brandNameShortAr: 'دار مكناسية',
  phoneDisplay: '06 03 24 76 26',
  phonePlain: '0603247626',
  phoneTel: '+212603247626',
  whatsappNumber: '212603247626',
  instagramUrl:
    'https://www.instagram.com/dar.meknassia?utm_source=ig_web_button_share_sheet&psln=ZDNlZDc0MzIxNw==',
  facebookUrl: 'https://web.facebook.com/profile.php?id=61575703202556',
  addressFr: '2, Rés. Jardin Maamoura, CEIC, Immeuble B, Mag 23, Sala Al Jadida 11100, Maroc',
  addressEn: '2, Res. Jardin Maamoura, CEIC, Building B, Shop 23, Sala Al Jadida 11100, Morocco',
  addressAr: '2، إقامة حديقة المعمورة، CEIC، عمارة B، محل 23، سلا الجديدة 11100، المغرب',
  plusCode: 'X7X8+PM Sala Al Jadida',
  mapQuery: 'Traiteur Dar Meknassia, 2 Res. Jardin Maamoura, Sala Al Jadida 11100, Morocco',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Traiteur+Dar+Meknassia+Sala+Al+Jadida+11100',
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=Traiteur%20Dar%20Meknassia%2C%20Sala%20Al%20Jadida%2011100%2C%20Morocco&t=&z=17&ie=UTF8&iwloc=B&output=embed',
} as const;

export function buildWhatsAppUrl(message?: string): string {
  const base = `https://wa.me/${BUSINESS_INFO.whatsappNumber}`;
  const trimmed = message?.trim();
  if (!trimmed) return base;
  return `${base}?text=${encodeURIComponent(trimmed)}`;
}

export function getDefaultWhatsAppMessage(lang: 'fr' | 'en' | 'ar'): string {
  if (lang === 'ar') {
    return 'السلام عليكم دار مكناسية، أرغب في تقديم طلب أو الحصول على عرض سعر للتموين.';
  }
  if (lang === 'en') {
    return 'Hello Dar Meknassia, I would like to place an order or request a catering quote.';
  }
  return 'Bonjour Dar Meknassia, je souhaite passer une commande ou demander un devis.';
}

export function getServiceWhatsAppMessage(
  lang: 'fr' | 'en' | 'ar',
  serviceTitle: string
): string {
  if (lang === 'ar') {
    return `السلام عليكم دار مكناسية، أرغب في الطلب أو الحصول على عرض سعر لخدمة: ${serviceTitle}.`;
  }
  if (lang === 'en') {
    return `Hello Dar Meknassia, I would like to order or request a quote for: ${serviceTitle}.`;
  }
  return `Bonjour Dar Meknassia, je souhaite commander ou demander un devis pour : ${serviceTitle}.`;
}

