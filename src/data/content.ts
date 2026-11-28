import { GalleryItem, Language, PageId, ServiceSlug } from '../types';

export function pickLang(lang: Language, fr: string, en: string, ar: string): string {
  if (lang === 'ar') return ar;
  if (lang === 'en') return en;
  return fr;
}

export interface NavItem {
  id: PageId;
  labelFr: string;
  labelEn: string;
  labelAr: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', labelFr: 'Accueil', labelEn: 'Home', labelAr: 'الرئيسية' },
  { id: 'about', labelFr: 'À propos', labelEn: 'About', labelAr: 'من نحن' },
  { id: 'services', labelFr: 'Nos prestations', labelEn: 'Services', labelAr: 'خدماتنا' },
  { id: 'gallery', labelFr: 'Galerie', labelEn: 'Gallery', labelAr: 'المعرض' },
  { id: 'corporate', labelFr: 'Traiteur entreprise', labelEn: 'Corporate', labelAr: 'تموين الشركات' },
  { id: 'contact', labelFr: 'Contact', labelEn: 'Contact', labelAr: 'اتصل بنا' },
];

export interface ServiceData {
  slug: ServiceSlug;
  assetKey: string;
  titleFr: string;
  titleEn: string;
  titleAr: string;
  shortFr: string;
  shortEn: string;
  shortAr: string;
  descriptionFr: string;
  descriptionEn: string;
  descriptionAr: string;
  whatsappMsgFr: string;
  whatsappMsgEn: string;
  whatsappMsgAr: string;
}

export const EVENT_SERVICES: ServiceData[] = [
  {
    slug: 'mariages',
    assetKey: 'weddingCatering',
    titleFr: 'Mariages',
    titleEn: 'Weddings',
    titleAr: 'حفلات الزفاف',
    shortFr: 'Service traiteur complet et dressage raffiné pour célébrer votre union.',
    shortEn: 'Full catering service and refined buffet styling to celebrate your union.',
    shortAr: 'خدمات تموين متكاملة وتنسيق راقٍ لموائد حفلات الزفاف المغربية.',
    descriptionFr:
      'Dar Meknassia vous accompagne pour la réception de votre mariage avec une cuisine marocaine soignée, des buffets élégants et une organisation attentive à chaque moment de la soirée.',
    descriptionEn:
      'Dar Meknassia supports your wedding reception with carefully prepared Moroccan cuisine, elegant buffet arrangements, and attentive organization throughout your celebration.',
    descriptionAr:
      'ترافقكم دار مكناسية في حفل زفافكم بتقديم أطباق مغربية أصيلة وبوفيهات أنيقة وتنسيق دقيق يليق بضيوفكم في هذه الليلة المميزة.',
    whatsappMsgFr:
      'Bonjour Traiteur Dar Meknassia, je souhaite obtenir des informations pour une prestation traiteur de mariage.',
    whatsappMsgEn:
      'Hello Dar Meknassia Catering, I would like to request information for a wedding catering service.',
    whatsappMsgAr:
      'السلام عليكم دار مكناسية، أود الاستفسار عن خدمة تموين حفل زفاف.',
  },
  {
    slug: 'fiancailles',
    assetKey: 'engagementBuffet',
    titleFr: 'Fiançailles',
    titleEn: 'Engagements',
    titleAr: 'حفلات الخطوبة',
    shortFr: 'Des buffets élégants et des douceurs traditionnelles pour vos fiançailles.',
    shortEn: 'Elegant buffets and traditional Moroccan sweets for your engagement.',
    shortAr: 'بوفيهات أنيقة وحلويات تقليدية لإحياء حفلات الخطوبة في أجواء راقية.',
    descriptionFr:
      'Pour marquer vos fiançailles dans une atmosphère chaleureuse et raffinée, nous préparons des assortiments sucrés, salés et des plats festifs adaptés à votre réception.',
    descriptionEn:
      'To mark your engagement in a warm, refined atmosphere, we prepare sweet and savory assortments alongside festive dishes tailored to your reception.',
    descriptionAr:
      'لإحياء حفل خطوبتكم في أجواء دافئة وراقية، نحضر تشكيلة متنوعة من الحلويات والمملحات والأطباق الاحتفالية حسب طبيعة استقبالكم.',
    whatsappMsgFr:
      'Bonjour Traiteur Dar Meknassia, je souhaite me renseigner pour une prestation de fiançailles.',
    whatsappMsgEn:
      'Hello Dar Meknassia Catering, I would like to inquire about catering for an engagement celebration.',
    whatsappMsgAr:
      'السلام عليكم دار مكناسية، أود الاستفسار عن خدمة تموين حفل خطوبة.',
  },
  {
    slug: 'akika',
    assetKey: 'akikaCelebration',
    titleFr: 'Akika',
    titleEn: 'Akika',
    titleAr: 'حفلات العقيقة',
    shortFr: 'Une cuisine familiale authentique pour célébrer la bienvenue de votre enfant.',
    shortEn: 'Authentic family cuisine to welcome your newborn with loved ones.',
    shortAr: 'مطبخ عائلي أصيل للاحتفال بمولودكم الجديد ومشاركة الفرحة مع الأحباب.',
    descriptionFr:
      'Nous mettons notre savoir-faire culinaire traditionnel au service de votre Akika, avec des plats généreux et une présentation fidèle aux coutumes de l’hospitalité marocaine.',
    descriptionEn:
      'We bring our traditional culinary craftsmanship to your Akika gathering, with generous dishes and presentation faithful to Moroccan hospitality customs.',
    descriptionAr:
      'نضع خبرتنا في الطبخ المغربي التقليدي رهن إشارتكم لإعداد أطباق العقيقة بلمسة أصيلة وتقديم يعكس كرم الضيافة المغربية.',
    whatsappMsgFr:
      'Bonjour Traiteur Dar Meknassia, je souhaite demander un devis pour une cérémonie d’Akika.',
    whatsappMsgEn:
      'Hello Dar Meknassia Catering, I would like to ask for a quote for an Akika celebration.',
    whatsappMsgAr:
      'السلام عليكم دار مكناسية، أود الاستفسار وطلب عرض سعر لحفل عقيقة.',
  },
  {
    slug: 'anniversaires',
    assetKey: 'birthdayCatering',
    titleFr: 'Anniversaires',
    titleEn: 'Birthdays',
    titleAr: 'أعياد الميلاد',
    shortFr: 'Pièces salées, douceurs et buffets conviviaux pour vos réceptions d’anniversaire.',
    shortEn: 'Savory bites, sweets, and welcoming buffets for birthday celebrations.',
    shortAr: 'مملحات وحلويات وبوفيهات متكاملة للاحتفال بأعياد الميلاد والمناسبات العائلية.',
    descriptionFr:
      'Pour réunir famille et proches autour d’un moment festif, Dar Meknassia compose des buffets variés mêlant amuse-bouches, salades, plats conviviaux et pâtisseries.',
    descriptionEn:
      'To bring family and friends together around a celebratory table, Dar Meknassia composes varied buffets featuring appetizers, salads, main dishes, and pastries.',
    descriptionAr:
      'لجمع العائلة والأصدقاء في لحظة احتفالية مميزة، تعد دار مكناسية بوفيهات متنوعة تجمع بين المقبلات والسلطات والأطباق والحلويات.',
    whatsappMsgFr:
      'Bonjour Traiteur Dar Meknassia, je souhaite organiser un buffet pour un anniversaire.',
    whatsappMsgEn:
      'Hello Dar Meknassia Catering, I would like to arrange catering for a birthday party.',
    whatsappMsgAr:
      'السلام عليكم دار مكناسية، أود الاستفسار عن خدمة بوفيه لعيد ميلاد.',
  },
  {
    slug: 'deuil',
    assetKey: 'funeralCatering',
    titleFr: 'Cérémonies de deuil',
    titleEn: 'Funeral Catering',
    titleAr: 'مناسبات العزاء',
    shortFr: 'Un accompagnement discret, digne et organisé pour vos réceptions de recueillement.',
    shortEn: 'Discreet, dignified, and well-organized catering for mourning gatherings.',
    shortAr: 'مرافقة هادئة ومنظمة لتقديم الضيافة في مناسبات العزاء بكل رصانة واحترام.',
    descriptionFr:
      'Dans les moments de recueillement, notre équipe assure une prise en charge sereine, ponctuelle et respectueuse, avec des plats traditionnels préparés avec soin pour accueillir vos proches.',
    descriptionEn:
      'During times of remembrance, our team provides serene, punctual, and respectful support with traditional dishes thoughtfully prepared to welcome family and guests.',
    descriptionAr:
      'في لحظات العزاء، يحرص فريقنا على تقديم خدمة منظمة وهادئة تحترم وقار المناسبة، مع تحضير أطباق تقليدية بعناية لاستقبال المعزين.',
    whatsappMsgFr:
      'Bonjour Traiteur Dar Meknassia, je souhaite vous contacter pour une prestation lors d’une cérémonie de deuil.',
    whatsappMsgEn:
      'Hello Dar Meknassia Catering, I would like to contact you regarding catering for a mourning ceremony.',
    whatsappMsgAr:
      'السلام عليكم دار مكناسية، أود التواصل معكم بخصوص خدمة التموين في مناسبة عزاء.',
  },
  {
    slug: 'soutenance',
    assetKey: 'soutenanceBuffet',
    titleFr: 'Buffets de soutenance',
    titleEn: 'Thesis Defense Buffets',
    titleAr: 'بوفيه مناقشة الأطروحات',
    shortFr: 'Des buffets soignés pour célébrer une réussite universitaire ou professionnelle.',
    shortEn: 'Polished buffets tailored for academic thesis defenses and milestones.',
    shortAr: 'بوفيهات أنيقة للاحتفال بالنجاح الجامعي ومناقشة البحوث والأطروحات.',
    descriptionFr:
      'Célébrez votre soutenance devant vos jurys, professeurs et proches avec un buffet structuré composé de pièces salées, mignardises, salades fraîches et pâtisseries marocaines.',
    descriptionEn:
      'Celebrate your thesis defense with your jury, professors, and family through a curated buffet of savory pastries, appetizers, salads, and Moroccan sweets.',
    descriptionAr:
      'احتفلوا بنجاحكم الأكاديمي أمام الأساتذة والأهل ببوفيه متناسق يضم المملحات والسلطات والحلويات المغربية والعصرية.',
    whatsappMsgFr:
      'Bonjour Traiteur Dar Meknassia, je souhaite commander un buffet pour une soutenance.',
    whatsappMsgEn:
      'Hello Dar Meknassia Catering, I would like to order a buffet for an academic thesis defense.',
    whatsappMsgAr:
      'السلام عليكم دار مكناسية، أود طلب بوفيه بمناسبة مناقشة أطروحة أو تخرج.',
  },
  {
    slug: 'commandes-speciales',
    assetKey: 'specialOrdersDelivery',
    titleFr: 'Livraison et commandes spéciales',
    titleEn: 'Special Orders & Delivery',
    titleAr: 'الطلبات الخاصة والتوصيل',
    shortFr: 'Plats, salades et plateaux de pâtisseries préparés sur commande et livrés chez vous.',
    shortEn: 'Custom Moroccan dishes, salads, and pastry platters prepared to order and delivered.',
    shortAr: 'أطباق رئيسية وسلطات وصواني حلويات تحضر حسب الطلب وتوصل إليكم.',
    descriptionFr:
      'Recevez à domicile ou sur votre lieu de réception nos plats traditionnels, plateaux de produits salés et assortiments de pâtisseries préparés selon votre commande.',
    descriptionEn:
      'Receive our traditional Moroccan dishes, savory assortments, and pastry platters prepared to order and delivered directly to your home or venue.',
    descriptionAr:
      'اطلبوا أطباقنا المغربية التقليدية أو تشكيلات المملحات والحلويات حسب رغبتكم مع خدمة توصيل منظمة إلى منزلكم أو مكان استقبالكم.',
    whatsappMsgFr:
      'Bonjour Traiteur Dar Meknassia, je souhaite passer une commande spéciale avec livraison.',
    whatsappMsgEn:
      'Hello Dar Meknassia Catering, I would like to place a special order with delivery.',
    whatsappMsgAr:
      'السلام عليكم دار مكناسية، أود تقديم طلب خاص مع خدمة التوصيل.',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g-5',
    assetKey: 'gallery05',
    titleFr: 'Table d’honneur or et noir',
    titleEn: 'Luxury Black & Gold Reception Table',
    titleAr: 'مائدة الشرف الفاخرة بالذهبي والأسود',
    captionFr:
      'Dressage complet de réception : vaisselle bordée d’or, candélabre, bouquets de fleurs fraîches, jus, macarons et bouchées salées.',
    captionEn:
      'Complete reception setting with gold-rimmed porcelain, black-and-gold candelabra, floral centerpiece, macarons, juices, and savories.',
    captionAr:
      'تنسيق متكامل لمائدة استقبال فاخرة بأطباق مذهبة وشمعدان وباقة ورود مع العصائر والماكارون والمملحات.',
    span: 'standard',
  },
  {
    id: 'g-7',
    assetKey: 'gallery07',
    titleFr: 'Duo de pastillas royales',
    titleEn: 'Duo of Royal Moroccan Pastillas',
    titleAr: 'ثنائي البسطيلة المغربية الملكية',
    captionFr:
      'Pastilla au poulet et amandes grillées garnie de briouates et œufs de caille, accompagnée d’une pastilla aux fruits de mer, crevettes et moules.',
    captionEn:
      'Chicken & toasted almond pastilla topped with mini briouates and quail eggs alongside a seafood pastilla garnished with shrimp, mussels, and lemon.',
    captionAr:
      'بسطيلة الدجاج واللوز المحمر مزينة بالبريوات وبيض السمان إلى جانب بسطيلة فواكه البحر المزينة بالقمرون وبلح البحر والليمون.',
    span: 'standard',
  },
  {
    id: 'g-8',
    assetKey: 'gallery08',
    titleFr: 'Méchoui d’agneau & légumes vapeur',
    titleEn: 'Roasted Lamb Méchoui Platter',
    titleAr: 'مشوي الخروف مع الخضر المطهوة على البخار',
    captionFr:
      'Épaule et côtelettes d’agneau rôties sur grand plat d’argent, entourées de carottes, haricots verts, brocolis, tomates cerises, mini briouates et coupelles de cumin et fleur de sel.',
    captionEn:
      'Slow-roasted lamb served on an expansive silver platter surrounded by steamed carrots, green beans, broccoli, cherry tomatoes, mini briouates, and cumin & sea salt.',
    captionAr:
      'لحم الخروف المحمر يقدم على طبق فضي كبير محاط بالجزر والفاصوليا الخضراء والبروكلي والطماطم الكرزية والبريوات مع الكمون والملح.',
    span: 'standard',
  },
  {
    id: 'g-6',
    assetKey: 'gallery06',
    titleFr: 'Centre de table cocktail & fruits secs',
    titleEn: 'Floral Centerpiece, Macarons & Cocktail Spread',
    titleAr: 'وسط المائدة بالورود والماكارون والمكسرات',
    captionFr:
      'Composition florale autour d’un candélabre doré avec coupes d’amandes grillées, macarons, fekkas salés aux amandes, jus frais et plateau de sushis.',
    captionEn:
      'Floral centerpiece beneath a gold candelabra surrounded by crystal bowls of roasted almonds, macarons, savory almond fekkas, fresh juices, and sushi.',
    captionAr:
      'تنسيق وسط المائدة بالورود الطبيعية مع كؤوس اللوز المحمص والماكارون والفقاص المالح والعصائر وطبق السوشي.',
    span: 'standard',
  },
  {
    id: 'g-9',
    assetKey: 'gallery09',
    titleFr: 'Plateau doré de sushis assortis',
    titleEn: 'Assorted Sushi on Gold Platter',
    titleAr: 'تشكيلة سوشي على طبق ذهبي',
    captionFr:
      'Makis saumon-avocat, california rolls enrobés d’avocat, tobiko rouge et sésame noir présentés sur plateau martelé doré avec sauce soja.',
    captionEn:
      'Avocado-draped California rolls, red tobiko rolls, black sesame rolls, and nori maki arranged on a hammered gold tray with soy dipping bowl.',
    captionAr:
      'تشكيلة متنوعة من لفائف السوشي بالأفوكادو والسمسم الأسود والتوبيكو تقدم على صينية ذهبية مع صلصة الصوجا.',
    span: 'standard',
  },
  {
    id: 'g-10',
    assetKey: 'gallery10',
    titleFr: 'Grand plateau de fruits de saison sculptés',
    titleEn: 'Server-Presented Fresh Fruit Platter',
    titleAr: 'طبق فواكه موسمية طازجة بتقديم مباشر',
    captionFr:
      'Ananas sculpté garni de brochettes de raisin rouge, clémentines, poire finement tranchée, pommes et pêches présentés en service gants noirs.',
    captionEn:
      'Carved pineapple with red grape skewers, peeled clementines, fanned pear, sliced apples, and peaches presented on a silver tray by gloved service staff.',
    captionAr:
      'أناناس مزين بحبات العنب الأحمر وكليمنتين وإجاص مقطع شرائح وتفاح وخوخ يقدم على طبق فضي مع خدمة راقية.',
    span: 'standard',
  },
  {
    id: 'g-1',
    assetKey: 'gallery01',
    titleFr: 'Corbeille d’apparat de fruits frais',
    titleEn: 'Sculpted Fresh Fruit Platter',
    titleAr: 'طبق تقديم الفواكه الطازجة',
    captionFr:
      'Présentation de mangue taillée en éventail, ananas, fraises, poires, pommes rouges, oranges et bananes sur plateau d’argent marocain.',
    captionEn:
      'Hand-carved mango, pineapple halves, strawberries, pears, apples, oranges, and bananas served on a traditional Moroccan silver platter.',
    captionAr:
      'تقديم راقٍ للمانجو المقطع والأناناس والفراولة والإجاص والتفاح والبرتقال على طبق فضي مغربي أصيل.',
    span: 'standard',
  },
  {
    id: 'g-2',
    assetKey: 'gallery02',
    titleFr: 'Pièce montée de mariage',
    titleEn: 'Tiered Wedding Cake',
    titleAr: 'كعكة زفاف مزينة بأوراق الذهب',
    captionFr:
      'Gâteau de cérémonie à trois étages couvert de pâte à sucre nacrée, perles blanches et éclats de feuilles d’or comestibles.',
    captionEn:
      'Three-tier ceremonial wedding cake finished in white fondant with pearl accents and delicate edible gold leaf.',
    captionAr:
      'كعكة زفاف فاخرة من ثلاث طبقات مزينة باللؤلؤ الأبيض وأوراق الذهب الصالحة للأكل.',
    span: 'standard',
  },
  {
    id: 'g-3',
    assetKey: 'gallery03',
    titleFr: 'Plateau doré de mignardises & petits fours',
    titleEn: 'Gold Tray of Assorted Mignardises & Petits Fours',
    titleAr: 'صينية ذهبية من الحلويات والميني باتيسري الفاخرة',
    captionFr:
      'Assortiment d’opéras au chocolat, tartelettes ganache-noisette, dômes glacés aux fruits rouges et au citron servis sur plateau miroir doré.',
    captionEn:
      'Assortment of chocolate opera slices, hazelnut tartlets, and glazed red-berry and lemon domes served on an ornate gold mirror tray.',
    captionAr:
      'تشكيلة فاخرة من قطع الأوبرا بالشوكولاتة وتارتولات البندق وقبب التوت والليمون تقدم على صينية ذهبية.',
    span: 'standard',
  },
  {
    id: 'g-4',
    assetKey: 'gallery04',
    titleFr: 'Plateau de jus frais de réception',
    titleEn: 'Fresh Reception Juices Tray',
    titleAr: 'صينية عصائر طازجة للاستقبال',
    captionFr:
      'Assortiment de jus de fruits frais (mangue-orange, fruits rouges et avocat) servis en verres taillés sur plateau d’apparat.',
    captionEn:
      'Assortment of fresh fruit juices (mango-orange, red berry, and avocado) served in cut-glass goblets on an ornate reception tray.',
    captionAr:
      'تشكيلة من العصائر الطبيعية الطازجة (المانجو والبرتقال، الفواكه الحمراء والأفوكادو) تقدم في كؤوس زجاجية أنيقة.',
    span: 'standard',
  },
  {
    id: 'g-11',
    assetKey: 'gallery11',
    titleFr: 'Bouchées cacao & amandes caramélisées',
    titleEn: 'Cocoa Cups with Caramelized Almonds',
    titleAr: 'تارتولات الكاكاو باللوز المكرمل',
    captionFr:
      'Coques sablées au cacao garnies d’éclats d’amandes torréfiées et caramélisées, présentées en coupe de porcelaine.',
    captionEn:
      'Crisp cocoa pastry cups generously filled with roasted caramelized almonds, stacked high in a porcelain serving bowl.',
    captionAr:
      'أكواب بسكويت الكاكاو الهش المحشوة برقائق اللوز المحمص والمكرمل تقدم في وعاء خزفي فاخر.',
    span: 'standard',
  },
  {
    id: 'g-12',
    assetKey: 'gallery12',
    titleFr: 'Sablés chocolat noir & feuille d’or',
    titleEn: 'Gold-Leaf Dark Chocolate Sablés',
    titleAr: 'صابلي الشوكولاتة الداكنة بأوراق الذهب',
    captionFr:
      'Sablés festonnés enrobés de chocolat noir fondant et sublimés d’une touche délicate de feuille d’or.',
    captionEn:
      'Scalloped Moroccan sablés coated in rich dark chocolate and finished with delicate accents of edible gold leaf.',
    captionAr:
      'قطع صابلي مغربية مغلفة بالشوكولاتة الداكنة ومزينة بلمسات دقيقة من أوراق الذهب.',
    span: 'standard',
  },
  {
    id: 'g-13',
    assetKey: 'gallery13',
    titleFr: 'Douceurs aux noix caramélisées',
    titleEn: 'Caramelized Walnut Ceremonial Pastries',
    titleAr: 'حلويات الجوز المكرمل في وعاء مطرز',
    captionFr:
      'Gâteaux traditionnels parfumés aux pépites de chocolat et couronnés de cerneaux de noix dorés au miel, présentés en coupe brodée.',
    captionEn:
      'Artisanal spiced walnut cookies studded with chocolate morsels and crowned with glazed whole walnuts in an embroidered ceremonial bowl.',
    captionAr:
      'حلويات تقليدية محشوة برقائق الشوكولاتة ومتوجة بأنصاف الجوز الملمع تقدم في طبق تقديم مطرز.',
    span: 'standard',
  },
  {
    id: 'g-14',
    assetKey: 'gallery14',
    titleFr: 'Gâteau de cérémonie aux framboises fraîches',
    titleEn: 'Fresh Raspberry Whipped Cream Cake',
    titleAr: 'كعكة احتفال بتوت العليق الطازج والكريمة',
    captionFr:
      'Grand entremets festif paré de rosaces de crème chantilly blanche, cœurs pochés et couronne généreuse de framboises fraîches.',
    captionEn:
      'Grand celebration cake bordered with piped white whipped-cream rosettes and hearts, lavishly topped with fresh red raspberries.',
    captionAr:
      'كعكة احتفال كبيرة مزينة بالكريمة المخفوقة البيضاء وتوت العليق الطازج على كامل السطح.',
    span: 'standard',
  },
];

export const WHY_CHOOSE_ITEMS = [
  {
    index: '01',
    titleFr: 'Savoir-faire marocain',
    titleEn: 'Moroccan Culinary Craft',
    titleAr: 'خبرة في المطبخ المغربي الأصيل',
    textFr:
      'Une maîtrise authentique des recettes traditionnelles et des gestes de l’hospitalité marocaine.',
    textEn:
      'Authentic mastery of traditional recipes and time-honored Moroccan hospitality.',
    textAr: 'إتقان أصيل للوصفات التقليدية وتقاليد الضيافة المغربية العريقة.',
  },
  {
    index: '02',
    titleFr: 'Prestations adaptées à chaque événement',
    titleEn: 'Tailored to Every Occasion',
    titleAr: 'خدمات مصممة حسب كل مناسبة',
    textFr:
      'Qu’il s’agisse d’une célébration intime, d’un mariage ou d’une cérémonie sobre, chaque service s’ajuste à votre contexte.',
    textEn:
      'From intimate family celebrations and weddings to dignified ceremonies, each service adapts to your needs.',
    textAr: 'سواء تعلق الأمر بحفل زفاف أو عقيقة أو مناسبة عائلية أو عزاء، تتكيف خدماتنا مع خصوصية مناسبتكم.',
  },
  {
    index: '03',
    titleFr: 'Variété de prestations',
    titleEn: 'Rich Culinary Variety',
    titleAr: 'تنوع في الخيارات والخدمات',
    textFr:
      'Des réceptions familiales complètes aux plateaux de mignardises, buffets et commandes sur mesure.',
    textEn:
      'From full family receptions to mignardise platters, buffets, and custom-tailored orders.',
    textAr: 'من حفلات الاستقبال العائلية الكاملة إلى صواني الحلويات والبوفيهات والطلبات الخاصة.',
  },
  {
    index: '04',
    titleFr: 'Présentation soignée',
    titleEn: 'Refined Presentation',
    titleAr: 'عناية فائقة بالتقديم والتنسيق',
    textFr:
      'Une attention constante portée à l’esthétique du dressage, à l’hygiène et à la qualité du service.',
    textEn:
      'Consistent care dedicated to visual presentation, hygiene, and service execution.',
    textAr: 'اهتمام مستمر بجمالية التقديم ونظافة التحضير وتنظيم الخدمة في أدق التفاصيل.',
  },
  {
    index: '05',
    titleFr: 'Solutions pour particuliers et professionnels',
    titleEn: 'Private & Corporate Solutions',
    titleAr: 'حلول للأفراد والمؤسسات المهنية',
    textFr:
      'Un accompagnement dédié autant aux réceptions familiales qu’aux besoins réguliers des entreprises.',
    textEn:
      'Dedicated support serving both family receptions and ongoing corporate meal programs.',
    textAr: 'مواكبة متكاملة تلبي احتياجات العائلات كما تستجيب لمتطلبات الشركات والمؤسسات.',
  },
];

export const CORPORATE_SECTORS = [
  {
    titleFr: 'Centres d’appels',
    titleEn: 'Call Centers',
    titleAr: 'مراكز النداء',
    descFr: 'Formules de repas pratiques et régulières adaptées aux horaires d’équipes.',
    descEn: 'Practical, scheduled meal box solutions adapted to shift teams.',
    descAr: 'صيغ وجبات عملية ومنتظمة تناسب أوقات عمل الفرق.',
  },
  {
    titleFr: 'Banques',
    titleEn: 'Banks',
    titleAr: 'المؤسسات البنكية',
    descFr: 'Déjeuners d’affaires, coffrets repas et pauses pour comités et directions.',
    descEn: 'Executive lunches, meal boxes, and meeting breaks for teams and leadership.',
    descAr: 'وجبات عمل وبوفيهات اجتماعات واستراحات للإدارة والفرق.',
  },
  {
    titleFr: 'Cliniques',
    titleEn: 'Clinics',
    titleAr: 'المصحات والعيادات',
    descFr: 'Repas préparés avec rigueur et hygiène pour le personnel et les structures médicales.',
    descEn: 'Hygienically prepared meal services designed for medical teams and clinics.',
    descAr: 'وجبات معدة وفق معايير صارمة للنظافة والتنظيم لفائدة الأطقم الإدارية والطبية.',
  },
  {
    titleFr: 'Entreprises & Organisations',
    titleEn: 'Companies & Organizations',
    titleAr: 'الشركات والهيئات المهنية',
    descFr: 'Solutions modulables pour séminaires, formations, journées d’équipe et repas quotidiens.',
    descEn: 'Flexible catering solutions for seminars, training days, and daily team meals.',
    descAr: 'حلول مرنة للندوات والتكوينات وأيام العمل والتموين اليومي.',
  },
];

export interface CopyBundle {
  heroKicker: string;
  heroTitle: string;
  heroSubtitle: string;
  heroPrimaryCta: string;
  heroSecondaryCta: string;
  heroFactLocationLabel: string;
  heroFactLocationVal: string;
  heroFactScopeLabel: string;
  heroFactScopeVal: string;
  heroFactPhoneLabel: string;
  whatsappBtn: string;
  followUs: string;
  introKicker: string;
  introTitle: string;
  introText1: string;
  introText2: string;
  introCta: string;
  servicesKicker: string;
  servicesTitle: string;
  servicesSubtitle: string;
  corporateCardTitle: string;
  corporateCardShort: string;
  discoverService: string;
  whyKicker: string;
  whyTitle: string;
  galleryKicker: string;
  galleryTitle: string;
  gallerySubtitle: string;
  viewFullGallery: string;
  corporateBannerKicker: string;
  corporateBannerTitle: string;
  corporateBannerText: string;
  corporateBannerCta: string;
  finalCtaTitle: string;
  finalCtaText: string;
  finalCtaButton: string;
  finalCtaWhatsapp: string;
  aboutPageTitle: string;
  aboutPageSubtitle: string;
  aboutSection1Title: string;
  aboutSection1Text: string;
  aboutSection2Title: string;
  aboutSection2Text: string;
  aboutSection3Title: string;
  aboutSection3Text: string;
  servicesPageTitle: string;
  servicesPageSubtitle: string;
  inquireWhatsapp: string;
  corporatePageKicker: string;
  corporatePageTitle: string;
  corporatePageSubtitle: string;
  corporateApproachTitle: string;
  corporateApproachText: string;
  corporateFormTitle: string;
  corporateFormSubtitle: string;
  galleryPageTitle: string;
  galleryPageSubtitle: string;
  contactPageTitle: string;
  contactPageSubtitle: string;
  contactInfoTitle: string;
  phoneLabel: string;
  addressLabel: string;
  socialLabel: string;
  mapTitle: string;
  openInMaps: string;
  contactFormTitle: string;
  contactFormSubtitle: string;
  submissionNotice: string;
  copySummary: string;
  copied: string;
  openWhatsappNow: string;
  footerTagline: string;
  footerNavTitle: string;
  footerContactTitle: string;
  footerRights: string;
}

export const UI_COPY: Record<Language, CopyBundle> = {
  fr: {
    heroKicker: 'Traiteur Marocain · Salé Al Jadida',
    heroTitle: "L'art de recevoir, la tradition de régaler.",
    heroSubtitle:
      'Dar Meknassia vous accompagne dans vos moments précieux avec un savoir-faire culinaire marocain authentique et des prestations adaptées à chaque occasion.',
    heroPrimaryCta: 'Découvrir nos prestations',
    heroSecondaryCta: 'Demander un devis',
    heroFactLocationLabel: 'Localisation',
    heroFactLocationVal: 'Salé Al Jadida, Maroc',
    heroFactScopeLabel: 'Prestations',
    heroFactScopeVal: 'Événements, Commandes & Entreprises',
    heroFactPhoneLabel: 'Ligne directe',
    whatsappBtn: 'WhatsApp',
    followUs: 'Réseaux sociaux',
    introKicker: 'Maison Dar Meknassia',
    introTitle: 'L’hospitalité marocaine au service de vos réceptions et commandes.',
    introText1:
      'Basée à Salé Al Jadida, Dar Meknassia est une maison de traiteur dédiée à la cuisine marocaine authentique, à l’organisation culinaire d’événements privés, aux commandes spéciales et à la restauration professionnelle.',
    introText2:
      'Chaque prestation est pensée avec rigueur et élégance : de la préparation des plats de cérémonie au dressage des buffets, pièces montées et coffrets repas pour les entreprises.',
    introCta: 'À propos de Dar Meknassia',
    servicesKicker: 'Savoir-faire & Accompagnement',
    servicesTitle: 'Nos prestations',
    servicesSubtitle:
      'Une offre complète pour accompagner les moments marquants de votre vie familiale comme les exigences de votre organisation professionnelle.',
    corporateCardTitle: 'Traiteur pour entreprises',
    corporateCardShort:
      'Boxes repas à emporter et solutions sur mesure pour centres d’appels, banques, cliniques et sociétés.',
    discoverService: 'Découvrir',
    whyKicker: 'Nos engagements',
    whyTitle: 'Pourquoi choisir Dar Meknassia ?',
    galleryKicker: 'Aperçu visuel',
    galleryTitle: 'Galerie de nos réalisations',
    gallerySubtitle:
      'Découvrez nos tables de réception, pastillas, méchouis, pièces montées, plateaux de mignardises et jus frais.',
    viewFullGallery: 'Ouvrir toute la galerie (14 photos)',
    corporateBannerKicker: 'Espace Professionnels',
    corporateBannerTitle: 'Des solutions de restauration pour les professionnels.',
    corporateBannerText:
      'Centres d’appels, banques, cliniques et entreprises : Dar Meknassia conçoit des boxes repas organisées et des prestations adaptées au rythme de vos équipes.',
    corporateBannerCta: 'Découvrir l’offre entreprise',
    finalCtaTitle: 'Préparons ensemble votre prochaine réception ou commande.',
    finalCtaText:
      'Partagez-nous la nature de votre événement, la date souhaitée ou vos besoins professionnels. Notre équipe vous répond rapidement par téléphone ou sur WhatsApp.',
    finalCtaButton: 'Demander un devis',
    finalCtaWhatsapp: 'Discuter sur WhatsApp',
    aboutPageTitle: 'À propos de Dar Meknassia',
    aboutPageSubtitle:
      'Traiteur marocain à Salé Al Jadida alliant authenticité culinaire, présentation soignée et sens de l’accueil.',
    aboutSection1Title: 'Une vocation : sublimer chaque moment de partage',
    aboutSection1Text:
      'Dar Meknassia accompagne particuliers, familles et professionnels à Salé Al Jadida et ses environs. Notre démarche repose sur le respect du goût marocain, la précision de la présentation et une écoute attentive de chaque demande.',
    aboutSection2Title: 'Des réceptions privées aux commandes du quotidien',
    aboutSection2Text:
      'Nous intervenons aussi bien pour les grandes célébrations — mariages, fiançailles, akika, anniversaires — que pour les soutenances académiques, les cérémonies de deuil ou les commandes spéciales livrées directement chez vous.',
    aboutSection3Title: 'Un partenaire fiable pour le secteur professionnel',
    aboutSection3Text:
      'Conscients des contraintes organisationnelles des entreprises, nous proposons également des boxes repas à emporter préparées pour les centres d’appels, banques, cliniques et établissements professionnels.',
    servicesPageTitle: 'Nos prestations événementielles',
    servicesPageSubtitle:
      'Chaque occasion mérite une attention particulière. Découvrez nos services dédiés et contactez-nous directement pour étudier votre besoin.',
    inquireWhatsapp: 'Demander des informations via WhatsApp',
    corporatePageKicker: 'Traiteur Entreprise',
    corporatePageTitle: 'Des solutions de restauration pour les professionnels.',
    corporatePageSubtitle:
      'Dar Meknassia accompagne les entreprises et les établissements professionnels avec des solutions de restauration adaptées à leurs besoins.',
    corporateApproachTitle: 'Boxes repas organisées & prestations B2B',
    corporateApproachText:
      'Pensées pour les collaborateurs, réunions et services quotidiens, nos boxes repas à emporter allient praticité, propreté irréprochable, régularité et plaisir culinaire.',
    corporateFormTitle: 'Demande de devis professionnel',
    corporateFormSubtitle:
      'Renseignez les besoins de votre établissement afin de préparer un échange direct et structuré.',
    galleryPageTitle: 'Galerie',
    galleryPageSubtitle:
      'Découvrez en images les réceptions, tables d’honneur, plats marocains et créations pâtissières signées Dar Meknassia.',
    contactPageTitle: 'Contact & Demande de devis',
    contactPageSubtitle:
      'Nous sommes à votre écoute à Salé Al Jadida pour toute demande de prestation, commande spéciale ou partenariat entreprise.',
    contactInfoTitle: 'Coordonnées directes',
    phoneLabel: 'Téléphone & WhatsApp',
    addressLabel: 'Adresse',
    socialLabel: 'Suivez-nous',
    mapTitle: 'Localisation — Salé Al Jadida',
    openInMaps: 'Ouvrir dans Google Maps',
    contactFormTitle: 'Envoyer une demande de devis',
    contactFormSubtitle:
      'Complétez le formulaire ci-dessous pour préparer votre demande personnalisée.',
    submissionNotice:
      'Transmission directe via WhatsApp : ce site ne dispose pas de serveur e-mail automatisé. En validant, votre récapitulatif structuré s’ouvre directement dans WhatsApp (0603247626) pour un envoi immédiat et fiable.',
    copySummary: 'Copier le récapitulatif',
    copied: 'Récapitulatif copié',
    openWhatsappNow: 'Ouvrir WhatsApp avec ce message',
    footerTagline: "L'art de recevoir, la tradition de régaler.",
    footerNavTitle: 'Navigation',
    footerContactTitle: 'Nous joindre',
    footerRights: 'Tous droits réservés.',
  },
  en: {
    heroKicker: 'Moroccan Catering · Salé Al Jadida',
    heroTitle: 'The art of hosting, the tradition of delighting.',
    heroSubtitle:
      'Dar Meknassia accompanies your cherished moments with authentic Moroccan culinary craftsmanship and bespoke catering services tailored to every occasion.',
    heroPrimaryCta: 'Explore our services',
    heroSecondaryCta: 'Request a quote',
    heroFactLocationLabel: 'Location',
    heroFactLocationVal: 'Salé Al Jadida, Morocco',
    heroFactScopeLabel: 'Services',
    heroFactScopeVal: 'Events, Custom Orders & Corporate',
    heroFactPhoneLabel: 'Direct Line',
    whatsappBtn: 'WhatsApp',
    followUs: 'Social Media',
    introKicker: 'Maison Dar Meknassia',
    introTitle: 'Moroccan hospitality crafted for your receptions and orders.',
    introText1:
      'Based in Salé Al Jadida, Dar Meknassia is a Moroccan catering house dedicated to authentic cuisine, private event hospitality, custom orders, and professional meal solutions.',
    introText2:
      'Every service is approached with precision and refinement — from ceremonial dishes and buffet styling to tiered celebration cakes and neatly packaged meal boxes for corporate teams.',
    introCta: 'About Dar Meknassia',
    servicesKicker: 'Craft & Hospitality',
    servicesTitle: 'Our Services',
    servicesSubtitle:
      'A complete catering offering supporting life’s milestone family gatherings as well as the operational rhythm of modern companies.',
    corporateCardTitle: 'Corporate Catering',
    corporateCardShort:
      'Organized takeaway meal boxes and custom solutions for call centers, banks, clinics, and companies.',
    discoverService: 'Explore',
    whyKicker: 'Our Standards',
    whyTitle: 'Why Choose Dar Meknassia?',
    galleryKicker: 'Visual Showcase',
    galleryTitle: 'Event & Reception Gallery',
    gallerySubtitle:
      'Explore our reception tables, pastillas, roasted méchoui, tiered cakes, mignardises, and fresh juices.',
    viewFullGallery: 'Open Full Gallery (14 photos)',
    corporateBannerKicker: 'Corporate Solutions',
    corporateBannerTitle: 'Catering solutions tailored for professionals.',
    corporateBannerText:
      'Call centers, banks, clinics, and businesses: Dar Meknassia prepares organized meal boxes and catering services matched to your team’s schedule.',
    corporateBannerCta: 'Explore Corporate Catering',
    finalCtaTitle: 'Let us prepare your next reception or custom order.',
    finalCtaText:
      'Share the nature of your event, your desired date, or your corporate needs. Our team responds promptly by phone or WhatsApp.',
    finalCtaButton: 'Request a Quote',
    finalCtaWhatsapp: 'Chat on WhatsApp',
    aboutPageTitle: 'About Dar Meknassia',
    aboutPageSubtitle:
      'Moroccan catering in Salé Al Jadida uniting culinary authenticity, refined presentation, and attentive hospitality.',
    aboutSection1Title: 'Our purpose: honoring every moment of gathering',
    aboutSection1Text:
      'Dar Meknassia serves families, private hosts, and professional organizations in Salé Al Jadida and surrounding areas. Our work is grounded in authentic Moroccan flavor, polished presentation, and careful attention to each request.',
    aboutSection2Title: 'From grand celebrations to special home orders',
    aboutSection2Text:
      'We cater weddings, engagements, Akika ceremonies, and birthdays, as well as thesis defense buffets, dignified funeral gatherings, and custom orders delivered directly to you.',
    aboutSection3Title: 'A reliable partner for professional establishments',
    aboutSection3Text:
      'Understanding the day-to-day rhythm of workplaces, we provide practical takeaway meal boxes prepared for call centers, banks, clinics, and corporate offices.',
    servicesPageTitle: 'Events & Catering Services',
    servicesPageSubtitle:
      'Every occasion calls for thoughtful care. Explore our dedicated services and contact us directly to discuss your event.',
    inquireWhatsapp: 'Inquire on WhatsApp',
    corporatePageKicker: 'Corporate Catering',
    corporatePageTitle: 'Catering solutions tailored for professionals.',
    corporatePageSubtitle:
      'Dar Meknassia supports companies and professional establishments with catering solutions adapted to their needs.',
    corporateApproachTitle: 'Organized Meal Boxes & B2B Services',
    corporateApproachText:
      'Designed for staff teams, meetings, and daily schedules, our takeaway meal boxes combine practicality, strict hygiene, consistency, and authentic flavor.',
    corporateFormTitle: 'Corporate Quotation Request',
    corporateFormSubtitle:
      'Share your organization’s requirements to initiate a direct, structured inquiry.',
    galleryPageTitle: 'Gallery',
    galleryPageSubtitle:
      'A curated showcase of receptions, table styling, ceremonial Moroccan dishes, and artisanal pastries by Dar Meknassia.',
    contactPageTitle: 'Contact & Quotation',
    contactPageSubtitle:
      'We are at your service in Salé Al Jadida for event catering, custom orders, and corporate partnerships.',
    contactInfoTitle: 'Direct Contact Information',
    phoneLabel: 'Phone & WhatsApp',
    addressLabel: 'Address',
    socialLabel: 'Follow Us',
    mapTitle: 'Location — Salé Al Jadida',
    openInMaps: 'Open in Google Maps',
    contactFormTitle: 'Send a Quotation Request',
    contactFormSubtitle: 'Complete the form below to prepare your personalized inquiry.',
    submissionNotice:
      'Direct WhatsApp submission: this website has no automated email server. Submitting opens your structured summary directly in WhatsApp (0603247626) for reliable, immediate delivery.',
    copySummary: 'Copy Summary',
    copied: 'Summary Copied',
    openWhatsappNow: 'Open WhatsApp with this message',
    footerTagline: 'The art of hosting, the tradition of delighting.',
    footerNavTitle: 'Navigation',
    footerContactTitle: 'Contact',
    footerRights: 'All rights reserved.',
  },
  ar: {
    heroKicker: 'دار مكناسية للتموين · سلا الجديدة',
    heroTitle: 'فن الضيافة، وأصالة المذاق.',
    heroSubtitle:
      'ترافقكم دار مكناسية في لحظاتكم الثمينة بخبرة طبخ مغربي أصيل وخدمات تموين مصممة بعناية لتناسب كل مناسبة.',
    heroPrimaryCta: 'اكتشفوا خدماتنا',
    heroSecondaryCta: 'اطلبوا عرض سعر',
    heroFactLocationLabel: 'الموقع',
    heroFactLocationVal: 'سلا الجديدة، المغرب',
    heroFactScopeLabel: 'الخدمات',
    heroFactScopeVal: 'المناسبات، الطلبات الخاصة والشركات',
    heroFactPhoneLabel: 'الهاتف المباشر',
    whatsappBtn: 'واتساب',
    followUs: 'تابعونا',
    introKicker: 'دار مكناسية للتموين',
    introTitle: 'الضيافة المغربية الأصيلة في خدمة مناسباتكم وطلباتكم.',
    introText1:
      'انطلاقاً من سلا الجديدة، تقدم دار مكناسية خدمات التموين والمطبخ المغربي الأصيل للمناسبات الخاصة، والطلبات حسب الطلب، بالإضافة إلى حلول الوجبات الموجهة للشركات والمؤسسات.',
    introText2:
      'نحرص في كل خدمة على الجمع بين جودة التحضير، وأناقة التقديم، والتنظيم المحكم، سواء في بوفيهات الأعراس وكعكات الزفاف أو في علب الوجبات المهنية.',
    introCta: 'تعرفوا على دار مكناسية',
    servicesKicker: 'خبرة ومواكبة شاملة',
    servicesTitle: 'خدماتنا',
    servicesSubtitle:
      'باقة متكاملة من الخدمات لتغطية مناسباتكم العائلية السعيدة ومتطلبات مؤسساتكم المهنية.',
    corporateCardTitle: 'تموين الشركات والمؤسسات',
    corporateCardShort:
      'علب وجبات جاهزة وحلول مخصصة لمراكز النداء، البنوك، المصحات والشركات.',
    discoverService: 'التفاصيل',
    whyKicker: 'التزامنا بالجودة',
    whyTitle: 'لماذا تختارون دار مكناسية؟',
    galleryKicker: 'معرض الأعمال',
    galleryTitle: 'لمحة عن تجهيزاتنا وإبداعاتنا',
    gallerySubtitle:
      'اكتشفوا تنسيق موائد الاستقبال، البسطيلة، المشوي، كعكات الزفاف، صواني الحلويات والعصائر الطازجة.',
    viewFullGallery: 'تصفح المعرض الكامل (14 صورة)',
    corporateBannerKicker: 'فضاء المؤسسات',
    corporateBannerTitle: 'حلول تموين متكاملة للمؤسسات والمهنيين.',
    corporateBannerText:
      'مراكز النداء، البنوك، المصحات والشركات: توفر دار مكناسية علب وجبات منظمة وخدمات تموين تتناسب مع إيقاع عمل فرقكم.',
    corporateBannerCta: 'اكتشفوا عروض الشركات',
    finalCtaTitle: 'لنخطط معاً لمناسبتكم أو طلبكم القادم.',
    finalCtaText:
      'شاركونا نوع المناسبة، التاريخ المطلوب أو احتياجات مؤسستكم، وسيتواصل معكم فريقنا بسرعة عبر الهاتف أو واتساب.',
    finalCtaButton: 'طلب عرض سعر',
    finalCtaWhatsapp: 'التواصل عبر واتساب',
    aboutPageTitle: 'من نحن — دار مكناسية',
    aboutPageSubtitle:
      'خدمة تموين مغربي في سلا الجديدة تجمع بين أصالة الطبخ، وأناقة التقديم، وحسن الاستقبال.',
    aboutSection1Title: 'رسالتنا: الارتقاء بكل لحظة ضيافة',
    aboutSection1Text:
      'تواكب دار مكناسية الأفراد والعائلات والمؤسسات في سلا الجديدة والمناطق المجاورة، مرتكزة على احترام النكهة المغربية الأصيلة، ودقة التقديم، والإنصات الجيد لمتطلبات كل زبون.',
    aboutSection2Title: 'من الحفلات الكبرى إلى الطلبات الخاصة',
    aboutSection2Text:
      'نرافقكم في حفلات الزفاف والخطوبة والعقيقة وأعياد الميلاد، كما نوفر خدمات منظمة لمناسبات التخرج وموائد العزاء والطلبات الخاصة مع التوصيل.',
    aboutSection3Title: 'شريك موثوق للقطاع المهني',
    aboutSection3Text:
      'إدراكاً منا لمتطلبات التنظيم داخل المؤسسات، نقدم علب وجبات جاهزة محضرة بعناية لمراكز النداء والبنوك والمصحات والشركات.',
    servicesPageTitle: 'خدماتنا للمناسبات',
    servicesPageSubtitle:
      'لكل مناسبة خصوصيتها، اكتشفوا خدماتنا المخصصة وتواصلوا معنا مباشرة لدراسة طلبكم.',
    inquireWhatsapp: 'الاستفسار عبر واتساب',
    corporatePageKicker: 'تموين الشركات',
    corporatePageTitle: 'حلول تموين متكاملة للمؤسسات والمهنيين.',
    corporatePageSubtitle:
      'تواكب دار مكناسية الشركات والمؤسسات المهنية بحلول إطعام وتموين تتكيف مع احتياجاتها.',
    corporateApproachTitle: 'علب وجبات منظمة وخدمات للشركات',
    corporateApproachText:
      'مصممة خصيصاً للموظفين والاجتماعات والوجبات اليومية، تجمع علب الوجبات لدينا بين العملية، والنظافة التامة، والانتظام، وجودة المذاق.',
    corporateFormTitle: 'طلب عرض سعر مهني للمؤسسات',
    corporateFormSubtitle:
      'املأوا المعطيات أسفله لترتيب تواصل مباشر ومنظم حول احتياجات مؤسستكم.',
    galleryPageTitle: 'المعرض',
    galleryPageSubtitle:
      'صور حقيقية لموائد الاستقبال والأطباق المغربية والحلويات الفاخرة من توقيع دار مكناسية للتموين.',
    contactPageTitle: 'اتصل بنا وطلب عرض السعر',
    contactPageSubtitle:
      'يسعدنا استقبال تواصلكم في سلا الجديدة لجميع طلبات المناسبات والطلبات الخاصة وتموين الشركات.',
    contactInfoTitle: 'معلومات التواصل المباشر',
    phoneLabel: 'الهاتف وواتساب',
    addressLabel: 'العنوان',
    socialLabel: 'تابعونا على',
    mapTitle: 'الموقع على الخريطة — سلا الجديدة',
    openInMaps: 'فتح في خرائط جوجل',
    contactFormTitle: 'إرسال طلب عرض سعر',
    contactFormSubtitle: 'املأوا الاستمارة التالية لإعداد طلبكم بشكل واضح ومفصل.',
    submissionNotice:
      'إرسال مباشر عبر واتساب: عند التأكيد يتم فتح ملخص طلبكم الكامل مباشرة في واتساب على الرقم 0603247626 لضمان التوصل الفوري.',
    copySummary: 'نسخ ملخص الطلب',
    copied: 'تم النسخ',
    openWhatsappNow: 'فتح واتساب بهذه الرسالة',
    footerTagline: 'فن الضيافة، وأصالة المذاق.',
    footerNavTitle: 'روابط سريعة',
    footerContactTitle: 'تواصل معنا',
    footerRights: 'جميع الحقوق محفوظة.',
  },
};
