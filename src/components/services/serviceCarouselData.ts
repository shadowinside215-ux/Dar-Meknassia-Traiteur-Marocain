import { EVENT_SERVICES, UI_COPY } from '../../data/content';
import { Language, PageId, ServiceSlug } from '../../types';

export interface CarouselServiceItem {
  id: string;
  indexLabel: string;
  targetPage: PageId;
  serviceSlug?: ServiceSlug;
  imageSrc: string;
  categoryFr: string;
  categoryEn: string;
  categoryAr: string;
  titleFr: string;
  titleEn: string;
  titleAr: string;
  shortFr: string;
  shortEn: string;
  shortAr: string;
}

const SERVICE_META: Record<
  ServiceSlug,
  {
    imageSrc: string;
    categoryFr: string;
    categoryEn: string;
    categoryAr: string;
  }
> = {
  mariages: {
    imageSrc: '/assets/media/services/mariages.webp',
    categoryFr: 'CÉLÉBRATION',
    categoryEn: 'CELEBRATION',
    categoryAr: 'احتفالات الزفاف',
  },
  fiancailles: {
    imageSrc: '/assets/media/services/fiancailles.webp',
    categoryFr: 'UNION',
    categoryEn: 'ENGAGEMENT',
    categoryAr: 'مناسبات الخطوبة',
  },
  akika: {
    imageSrc: '/assets/media/services/akika.webp',
    categoryFr: 'TRADITION',
    categoryEn: 'TRADITION',
    categoryAr: 'تقاليد أصيلة',
  },
  anniversaires: {
    imageSrc: '/assets/media/services/anniversaires.webp?v=2',
    categoryFr: 'FESTIVITÉ',
    categoryEn: 'CELEBRATION',
    categoryAr: 'أعياد ومناسبات',
  },
  soutenance: {
    imageSrc: '/assets/media/services/soutenance.webp',
    categoryFr: 'BUFFETS',
    categoryEn: 'BUFFETS',
    categoryAr: 'بوفيهات راقية',
  },
  'commandes-speciales': {
    imageSrc: '/assets/media/services/commandes-speciales.webp',
    categoryFr: 'SUR MESURE',
    categoryEn: 'BESPOKE ORDERS',
    categoryAr: 'طلبات خاصة',
  },
  deuil: {
    imageSrc: '/assets/media/services/deuil.webp',
    categoryFr: 'RECUEILLEMENT',
    categoryEn: 'DIGNIFIED SERVICE',
    categoryAr: 'مناسبات العزاء',
  },
};

/**
 * Curated order for the 3D Circular Carousel showcasing all 8 existing Dar Meknassia services
 * while preserving every existing title, description, translation, and navigation target.
 */
export function buildCarouselServices(): CarouselServiceItem[] {
  const bySlug = new Map(EVENT_SERVICES.map((s) => [s.slug, s]));
  const orderedEventSlugs: ServiceSlug[] = [
    'mariages',
    'fiancailles',
    'akika',
    'anniversaires',
    'soutenance',
  ];

  const items: CarouselServiceItem[] = [];

  for (const slug of orderedEventSlugs) {
    const svc = bySlug.get(slug);
    if (!svc) continue;
    const meta = SERVICE_META[slug];
    items.push({
      id: svc.slug,
      indexLabel: String(items.length + 1).padStart(2, '0'),
      targetPage: 'services',
      serviceSlug: svc.slug,
      imageSrc: meta.imageSrc,
      categoryFr: meta.categoryFr,
      categoryEn: meta.categoryEn,
      categoryAr: meta.categoryAr,
      titleFr: svc.titleFr,
      titleEn: svc.titleEn,
      titleAr: svc.titleAr,
      shortFr: svc.shortFr,
      shortEn: svc.shortEn,
      shortAr: svc.shortAr,
    });
  }

  // Dedicated Corporate Catering flagship card
  items.push({
    id: 'corporate',
    indexLabel: String(items.length + 1).padStart(2, '0'),
    targetPage: 'corporate',
    imageSrc: '/assets/media/services/corporate.webp?v=2',
    categoryFr: 'PROFESSIONNELS',
    categoryEn: 'CORPORATE',
    categoryAr: 'تموين الشركات',
    titleFr: UI_COPY.fr.corporateCardTitle,
    titleEn: UI_COPY.en.corporateCardTitle,
    titleAr: UI_COPY.ar.corporateCardTitle,
    shortFr: UI_COPY.fr.corporateCardShort,
    shortEn: UI_COPY.en.corporateCardShort,
    shortAr: UI_COPY.ar.corporateCardShort,
  });

  // Remaining existing services (Livraison & commandes spéciales, Cérémonies de deuil)
  for (const slug of ['commandes-speciales', 'deuil'] as ServiceSlug[]) {
    const svc = bySlug.get(slug);
    if (!svc) continue;
    const meta = SERVICE_META[slug];
    items.push({
      id: svc.slug,
      indexLabel: String(items.length + 1).padStart(2, '0'),
      targetPage: 'services',
      serviceSlug: svc.slug,
      imageSrc: meta.imageSrc,
      categoryFr: meta.categoryFr,
      categoryEn: meta.categoryEn,
      categoryAr: meta.categoryAr,
      titleFr: svc.titleFr,
      titleEn: svc.titleEn,
      titleAr: svc.titleAr,
      shortFr: svc.shortFr,
      shortEn: svc.shortEn,
      shortAr: svc.shortAr,
    });
  }

  return items;
}

export const CAROUSEL_SECTION_COPY: Record<
  Language,
  {
    sectionLabel: string;
    heading: string;
    instruction: string;
    mobileSwipeHint: string;
    discoverCta: string;
    previousLabel: string;
    nextLabel: string;
  }
> = {
  fr: {
    sectionLabel: "L'EXCELLENCE POUR CHAQUE OCCASION",
    heading: 'Nos prestations',
    instruction: 'Défilez pour découvrir notre univers',
    mobileSwipeHint: 'Glissez horizontalement pour parcourir nos prestations',
    discoverCta: 'Découvrir',
    previousLabel: 'Prestation précédente',
    nextLabel: 'Prestation suivante',
  },
  en: {
    sectionLabel: 'EXCELLENCE FOR EVERY OCCASION',
    heading: 'Our Services',
    instruction: 'Scroll to explore our world',
    mobileSwipeHint: 'Swipe sideways to browse our services',
    discoverCta: 'Explore',
    previousLabel: 'Previous service',
    nextLabel: 'Next service',
  },
  ar: {
    sectionLabel: 'التميّز لكل مناسبة',
    heading: 'خدماتنا',
    instruction: 'مرّروا لاكتشاف عالمنا',
    mobileSwipeHint: 'اسحبوا أفقياً لاستعراض جميع الخدمات',
    discoverCta: 'اكتشفوا',
    previousLabel: 'الخدمة السابقة',
    nextLabel: 'الخدمة التالية',
  },
};
