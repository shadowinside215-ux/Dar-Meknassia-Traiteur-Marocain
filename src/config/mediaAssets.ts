import { MediaAsset } from '../types';

export const LOGO_ASSET_PATH =
  '/assets/aistudio/491466305_17842408059478368_2823791308766370791_n_117a6145.jpg';

export const HERO_FRUIT_PLATTER_PATH =
  '/assets/aistudio/626178275_17875802901478368_18412310968860040_n_3eaa2057.jpg';

export const CRAFTSMANSHIP_CAKE_PATH =
  '/assets/aistudio/602010107_17870948508478368_1409174367885152994_n_8baff622.jpg';

export const MIGNARDISES_TRAY_PATH =
  '/assets/aistudio/Screenshot_2026-11-28_132903_743e98b2.png';

export const JUICES_TRAY_PATH =
  '/assets/aistudio/image_f2d674a8.png';

/**
 * Centralized Media Asset Registry for Traiteur Dar Meknassia.
 * Contains strictly the verified local uploaded photographs.
 */
export const MEDIA_ASSETS: Record<string, MediaAsset> = {
  logo: {
    id: 'logo',
    filename: '491466305_17842408059478368_2823791308766370791_n_117a6145.jpg',
    src: LOGO_ASSET_PATH,
    type: 'image',
    aspectRatio: '1:1',
    labelFr: 'Logo officiel Dar Meknassia',
    labelEn: 'Dar Meknassia Official Logo',
    labelAr: 'الشعار الرسمي لدار مكناسية',
  },
  heroMain: {
    id: 'heroMain',
    filename: '626178275_17875802901478368_18412310968860040_n_3eaa2057.jpg',
    src: HERO_FRUIT_PLATTER_PATH,
    type: 'image',
    aspectRatio: '3:2',
    labelFr: 'Dar Meknassia — Corbeille d’apparat de fruits frais',
    labelEn: 'Dar Meknassia — Sculpted Fresh Fruit Platter',
    labelAr: 'دار مكناسية — طبق تقديم الفواكه الطازجة',
  },
  aboutAtelier: {
    id: 'aboutAtelier',
    filename: '602010107_17870948508478368_1409174367885152994_n_8baff622.jpg',
    src: CRAFTSMANSHIP_CAKE_PATH,
    type: 'image',
    aspectRatio: '4:5',
    labelFr: 'Savoir-faire culinaire — Pièce montée dorée à la feuille d’or',
    labelEn: 'Culinary Craftsmanship — Gold-Leaf Tiered Wedding Cake',
    labelAr: 'الحرفية والإتقان — كعكة زفاف مزينة بأوراق الذهب',
  },
  gallery01: {
    id: 'gallery01',
    filename: '626178275_17875802901478368_18412310968860040_n_3eaa2057.jpg',
    src: HERO_FRUIT_PLATTER_PATH,
    type: 'image',
    aspectRatio: '3:2',
    labelFr: 'Corbeille d’apparat de fruits frais sculptés',
    labelEn: 'Sculpted Fresh Fruit Reception Platter',
    labelAr: 'طبق تقديم الفواكه الطازجة بتقطيع فني',
  },
  gallery02: {
    id: 'gallery02',
    filename: '602010107_17870948508478368_1409174367885152994_n_8baff622.jpg',
    src: CRAFTSMANSHIP_CAKE_PATH,
    type: 'image',
    aspectRatio: '4:5',
    labelFr: 'Pièce montée de mariage à trois étages et feuilles d’or',
    labelEn: 'Three-Tier Wedding Cake with Gold Leaf',
    labelAr: 'كعكة زفاف من ثلاث طبقات مزينة بأوراق الذهب',
  },
  gallery03: {
    id: 'gallery03',
    filename: 'Screenshot_2026-11-28_132903_743e98b2.png',
    src: MIGNARDISES_TRAY_PATH,
    type: 'image',
    aspectRatio: '16:10',
    labelFr: 'Plateau doré de mignardises et petits fours de réception',
    labelEn: 'Gold Tray of Assorted Mignardises & Petits Fours',
    labelAr: 'صينية ذهبية من الحلويات والميني باتيسري الفاخرة',
  },
  gallery04: {
    id: 'gallery04',
    filename: 'image_f2d674a8.png',
    src: JUICES_TRAY_PATH,
    type: 'image',
    aspectRatio: '3:2',
    labelFr: 'Plateau de jus frais de réception en verres taillés',
    labelEn: 'Fresh Reception Juices Tray in Cut-Glass Goblets',
    labelAr: 'صينية عصائر طازجة للاستقبال في كؤوس زجاجية أنيقة',
  },
};
