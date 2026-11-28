import { Language } from '../types';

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

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encoded}`;
}

export function getDefaultWhatsAppMessage(lang: Language): string {
  if (lang === 'ar') {
    return 'السلام عليكم دار مكناسية، أود الاستفسار وطلب معلومات بخصوص خدمات التموين لديكم.';
  }
  if (lang === 'en') {
    return 'Hello Dar Meknassia Catering, I would like to inquire or request a quote for your catering services.';
  }
  return 'Bonjour Traiteur Dar Meknassia, je souhaite obtenir des renseignements ou demander un devis pour une prestation.';
}
