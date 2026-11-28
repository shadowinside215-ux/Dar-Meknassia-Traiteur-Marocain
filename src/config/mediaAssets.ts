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

export const TABLE_CENTERPIECE_PATH =
  '/assets/aistudio/image_9b119a4f.png';

export const RECEPTION_TABLE_FULL_PATH =
  '/assets/aistudio/Screenshot_2026-11-28_140109_6de87c3d.png';

export const PASTILLAS_DUO_PATH =
  '/assets/aistudio/Screenshot_2026-11-28_140142_046f64b5.png';

export const MECHOUI_LAMB_PATH =
  '/assets/aistudio/Screenshot_2026-11-28_140129_95f64396.png';

export const SUSHI_PLATTER_PATH =
  '/assets/aistudio/Screenshot_2026-11-28_140059_7c660367.png';

export const SERVER_FRUIT_TRAY_PATH =
  '/assets/aistudio/Screenshot_2026-11-28_140157_e98cabc7.png';

export const ALMOND_CHOCOLATE_CUPS_PATH =
  '/assets/aistudio/Screenshot_2026-11-28_140209_e0082c8e.png';

export const GOLD_LEAF_SABLES_PATH =
  '/assets/aistudio/Screenshot_2026-11-28_140218_574c9e76.png';

export const WALNUT_COOKIES_PATH =
  '/assets/aistudio/Screenshot_2026-11-28_140240_29a70ff5.png';

export const RASPBERRY_CAKE_PATH =
  '/assets/aistudio/Screenshot_2026-11-28_140410_0fe74546.png';

/**
 * Centralized Media Asset Registry for Traiteur Dar Meknassia.
 * Contains strictly verified local uploaded photographs.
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
  gallery05: {
    id: 'gallery05',
    filename: 'Screenshot_2026-11-28_140109_6de87c3d.png',
    src: RECEPTION_TABLE_FULL_PATH,
    type: 'image',
    aspectRatio: '3:2',
    labelFr: 'Table d’honneur et arts de la table or et noir',
    labelEn: 'Luxury Black & Gold Reception Table Setting',
    labelAr: 'تنسيق مائدة استقبال فاخرة باللونين الذهبي والأسود',
  },
  gallery06: {
    id: 'gallery06',
    filename: 'image_9b119a4f.png',
    src: TABLE_CENTERPIECE_PATH,
    type: 'image',
    aspectRatio: '3:2',
    labelFr: 'Centre de table fleuri, macarons, fruits secs et bouchées salées',
    labelEn: 'Floral Table Centerpiece with Macarons, Roasted Nuts & Savory Bites',
    labelAr: 'وسط المائدة بالورود والماكارون والمكسرات والمملحات',
  },
  gallery07: {
    id: 'gallery07',
    filename: 'Screenshot_2026-11-28_140142_046f64b5.png',
    src: PASTILLAS_DUO_PATH,
    type: 'image',
    aspectRatio: '4:3',
    labelFr: 'Duo de pastillas royales : poulet aux amandes & fruits de mer',
    labelEn: 'Duo of Royal Moroccan Pastillas: Chicken Almond & Seafood',
    labelAr: 'ثنائي البسطيلة المغربية الملكية بالدجاج واللوز وفواكه البحر',
  },
  gallery08: {
    id: 'gallery08',
    filename: 'Screenshot_2026-11-28_140129_95f64396.png',
    src: MECHOUI_LAMB_PATH,
    type: 'image',
    aspectRatio: '4:3',
    labelFr: 'Méchoui d’agneau rôti et sa farandole de légumes vapeur',
    labelEn: 'Roasted Lamb Méchoui Platter with Steamed Vegetables',
    labelAr: 'طبق مشوي الخروف المحمر مع تشكيلة الخضر المطهوة على البخار',
  },
  gallery09: {
    id: 'gallery09',
    filename: 'Screenshot_2026-11-28_140059_7c660367.png',
    src: SUSHI_PLATTER_PATH,
    type: 'image',
    aspectRatio: '3:2',
    labelFr: 'Assortiment de sushis et california rolls sur plateau doré',
    labelEn: 'Assorted Sushi & California Rolls on Gold Platter',
    labelAr: 'تشكيلة سوشي وكاليفورنيا رولز على طبق ذهبي',
  },
  gallery10: {
    id: 'gallery10',
    filename: 'Screenshot_2026-11-28_140157_e98cabc7.png',
    src: SERVER_FRUIT_TRAY_PATH,
    type: 'image',
    aspectRatio: '4:3',
    labelFr: 'Service à la main d’un grand plateau de fruits frais sculptés',
    labelEn: 'Server-Presented Sculpted Fresh Fruit Platter',
    labelAr: 'تقديم طبق فاخر من الفواكه الموسمية المقطعة بفنية',
  },
  gallery11: {
    id: 'gallery11',
    filename: 'Screenshot_2026-11-28_140209_e0082c8e.png',
    src: ALMOND_CHOCOLATE_CUPS_PATH,
    type: 'image',
    aspectRatio: '4:3',
    labelFr: 'Tartelettes au cacao garnies d’amandes caramélisées',
    labelEn: 'Cocoa Pastry Cups Filled with Caramelized Almonds',
    labelAr: 'تارتولات الكاكاو المحشوة باللوز المكرمل',
  },
  gallery12: {
    id: 'gallery12',
    filename: 'Screenshot_2026-11-28_140218_574c9e76.png',
    src: GOLD_LEAF_SABLES_PATH,
    type: 'image',
    aspectRatio: '4:3',
    labelFr: 'Sablés au chocolat noir décorés à la feuille d’or',
    labelEn: 'Dark Chocolate Sablés Accented with Edible Gold Leaf',
    labelAr: 'صابلي بالشوكولاتة الداكنة مزين بأوراق الذهب',
  },
  gallery13: {
    id: 'gallery13',
    filename: 'Screenshot_2026-11-28_140240_29a70ff5.png',
    src: WALNUT_COOKIES_PATH,
    type: 'image',
    aspectRatio: '4:3',
    labelFr: 'Douceurs traditionnelles aux noix caramélisées en coupe brodée',
    labelEn: 'Spiced Walnut Pastries Crowned with Caramelized Walnuts',
    labelAr: 'حلويات تقليدية بالجوز المكرمل في وعاء مطرز',
  },
  gallery14: {
    id: 'gallery14',
    filename: 'Screenshot_2026-11-28_140410_0fe74546.png',
    src: RASPBERRY_CAKE_PATH,
    type: 'image',
    aspectRatio: '4:3',
    labelFr: 'Gâteau de cérémonie à la crème et framboises fraîches',
    labelEn: 'Whipped Cream Celebration Cake Topped with Fresh Raspberries',
    labelAr: 'كعكة احتفال بالكريمة المخفوقة وتوت العليق الطازج',
  },
};
