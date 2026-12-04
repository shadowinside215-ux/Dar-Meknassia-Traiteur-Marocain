import { GalleryItem, Language, PageId, ServiceSlug, VideoReelItem } from '../types';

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
  { id: 'gallery', labelFr: 'Nos réalisations', labelEn: 'Our Work', labelAr: 'أعمالنا' },
  { id: 'corporate', labelFr: 'Traiteur entreprise', labelEn: 'Corporate', labelAr: 'تموين الشركات' },
  { id: 'contact', labelFr: 'Contact', labelEn: 'Contact', labelAr: 'اتصل بنا' },
];

export interface ServiceData {
  slug: ServiceSlug;
  titleFr: string;
  titleEn: string;
  titleAr: string;
  shortFr: string;
  shortEn: string;
  shortAr: string;
  descriptionFr: string;
  descriptionEn: string;
  descriptionAr: string;
}

export const EVENT_SERVICES: ServiceData[] = [
  {
    slug: 'mariages',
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
  },
  {
    slug: 'fiancailles',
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
  },
  {
    slug: 'akika',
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
  },
  {
    slug: 'anniversaires',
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
  },
  {
    slug: 'deuil',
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
  },
  {
    slug: 'soutenance',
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
  },
  {
    slug: 'commandes-speciales',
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
  },
];

export const VIDEO_REELS: VideoReelItem[] = [
  {
    id: 'reel-reception-traiteur',
    src: '/assets/media/videos/reel-reception-traiteur.mp4',
    poster: '/assets/media/videos/poster-reception-traiteur.webp',
    durationLabel: '1:45',
    titleFr: 'Mariages & Réceptions d’Exception',
    titleEn: 'Grand Weddings & Ceremonial Receptions',
    titleAr: 'حفلات الزفاف والاستقبال الفاخرة',
    captionFr:
      'Immersion au cœur de nos prestations complètes : tables d’honneur, cérémonie du thé à la menthe, pastillas royales, méchoui, pâtisseries marocaines et pièce montée.',
    captionEn:
      'Inside our full-service Moroccan catering: floral gala tables, traditional mint tea ceremony, royal pastillas, roasted méchoui, traditional pastries, and tiered wedding cake.',
    captionAr:
      'جولة في قلب خدماتنا المتكاملة: موائد الاستقبال المزينة بالورود، مراسم الشاي المغربي، البسطيلة الملكية، المشوي، الحلويات التقليدية وكعكة الزفاف.',
  },
  {
    id: 'reel-table-gala-jardin',
    src: '/assets/media/videos/reel-table-gala-jardin.mp4',
    poster: '/assets/media/videos/poster-table-gala-jardin.webp',
    durationLabel: '0:24',
    titleFr: 'Art de la Table & Réception en Plein Air',
    titleEn: 'Open-Air Garden Gala & Table Styling',
    titleAr: 'فن تنسيق الموائد في الحفلات الخارجية',
    captionFr:
      'Dressage raffiné en jardin au coucher du soleil : centres floraux aux bougies flottantes, porcelaine bordée d’or, verrerie en cristal et douceurs d’accueil.',
    captionEn:
      'Refined sunset garden styling featuring floating-candle floral centerpieces, gold-rimmed porcelain tableware, crystal glassware, and welcoming sweets.',
    captionAr:
      'تنسيق راقٍ في الحديقة عند غروب الشمس: باقات زهور بالشموع العائمة، أوانٍ مذهبة، كؤوس كريستال وحلويات الاستقبال الراقية.',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'work-01',
    assetKey: 'work01',
    titleFr: 'Plateau Prestige de Mignardises en Argent',
    titleEn: 'Silver Platter of Gourmet Mignardises',
    titleAr: 'صينية فضية للحلويات العصرية الفاخرة',
    captionFr:
      'Assortiment servi sur plateau en argent : carrés au chocolat noir et ganache, tartelettes aux noix et noisettes caramélisées, entremets pistache-framboise, dômes citron meringué dorés et douceurs vanille-caramel.',
    captionEn:
      'Hand-served silver tray featuring dark chocolate ganache squares, caramelized walnut and hazelnut tartlets, pistachio-raspberry entremets, torched lemon meringue domes, and layered caramel-vanilla pastries.',
    captionAr:
      'تشكيلة راقية مقدمة على صينية فضية تضم مربعات الشوكولاتة الداكنة، تارتليت الجوز والبندق المكرمل، حلويات الفستق والتوت، قباب الليمون بالمورانغ وكعكات الكراميل والفانيليا.',
  },
  {
    id: 'work-02',
    assetKey: 'work02',
    titleFr: 'Centre de Table d’Accueil & Tartelettes aux Fruits',
    titleEn: 'Signature Reception Centerpiece & Fresh Fruit Tartlets',
    titleAr: 'تنسيق طاولة الاستقبال وتارتليت الفواكه الطازجة',
    captionFr:
      'Dressage de table signé Dar Meknassia réunissant tartelettes fraîches au kiwi, banane, myrtilles et pêche, coupes en cristal de macarons, feuilletés aux amandes et bouquet de roses rouges et blanches.',
    captionEn:
      'Dar Meknassia table display showcasing fresh kiwi, banana, blueberry, and peach custard tartlets alongside crystal chalices of French macarons, almond crisps, and red-and-white roses.',
    captionAr:
      'تقديم مميز بتوقيع دار مكناسية يجمع بين تارتليت الكيوي والموز والتوت والخوخ، وكؤوس الكريستال المليئة بالماكارون وحلويات اللوز وباقة الورود الحمراء والبيضاء.',
  },
  {
    id: 'work-03',
    assetKey: 'work03',
    titleFr: 'Plateau Miroir Doré de Petits Fours',
    titleEn: 'Gold Mirror Tray of Luxury Petits Fours',
    titleAr: 'صينية مرآة ذهبية للبتي فور الفاخر',
    captionFr:
      'Sélection haute pâtisserie présentée sur miroir doré : opéras chocolat-fruits rouges, bouchées citron pavot, tartelettes aux amandes caramélisées, carrés pistache, dômes rouges brillants et rosaces au chocolat noir.',
    captionEn:
      'Fine pastry assortment on a sculpted gold mirror tray: berry-glazed chocolate opera squares, lemon poppy-seed bites, caramelized almond tartlets, layered pistachio squares, and dark chocolate swirls.',
    captionAr:
      'تشكيلة حلويات راقية على صينية مرآة ذهبية تضم مربعات الشوكولاتة والتوت الأحمر، قطع الليمون وبذور الخشخاش، تارتليت اللوز المكرمل، مربعات الفستق وورود الشوكولاتة الداكنة.',
  },
  {
    id: 'work-04',
    assetKey: 'work04',
    titleFr: 'Plateau Royal de Fruits Sculptés & Gâteau Meringué',
    titleEn: 'Carved Royal Fruit Platter & Meringue Celebration Cake',
    titleAr: 'طبق ملكي للفواكه المنحوتة وكعكة المورانغ',
    captionFr:
      'Composition artistique de fruits frais de saison — raisins en coupe de cristal, ananas sculpté en couronne, kiwis, oranges, pêches et bananes — accompagnée d’un gâteau glacé couronné de meringues dorées.',
    captionEn:
      'Sculpted seasonal fruit display featuring crystal-stemmed green grapes, carved pineapple crown, kiwi rosettes, oranges, peaches, and bananas paired with a frosted meringue-topped celebration cake.',
    captionAr:
      'تنسيق فني للفواكه الموسمية الطازجة من عنب في كأس كريستال وأناناس منحوت وكيوي وبرتقال وخوخ وموز، مرفوق بكعكة احتفالية مزينة بقباب المورانغ الذهبية.',
  },
  {
    id: 'work-05',
    assetKey: 'work05',
    titleFr: 'Coffret Brodé de Gâteaux Marocains aux Amandes',
    titleEn: 'Embroidered Box of Artisanal Moroccan Almond Pastries',
    titleAr: 'علبة مطرزة لحلويات اللوز المغربية التقليدية',
    captionFr:
      'Couronnes traditionnelles marocaines façonnées à la main, délicatement striées et enrobées d’amandes concassées dorées, présentées dans un coffret rond brodé artisanal.',
    captionEn:
      'Hand-fluted traditional Moroccan almond ring pastries delicately coated with golden crushed almonds, presented generously in a traditional embroidered round box.',
    captionAr:
      'حلويات مغربية تقليدية محضرة يدوياً على شكل تيجان مزخرفة ومغطاة باللوز المحمص المهرمش، مقدمة بأناقة داخل علبة دائرية مطرزة.',
  },
  {
    id: 'work-06',
    assetKey: 'work06',
    titleFr: 'Viande aux Pruneaux & Seffa Royale sur Piédestal',
    titleEn: 'Braised Beef with Prunes & Pedestal Royal Seffa',
    titleAr: 'اللحم بالبرقوق والسفة الملكية بطابقين',
    captionFr:
      'Plat cérémonial marocain à deux étages : viande fondante mijotée aux pruneaux, sésame, amandes grillées et ananas, surmontée d’une seffa moulée garnie de dattes, noix, pêches et pétales de rose.',
    captionEn:
      'Two-tier Moroccan ceremonial centerpiece: tender spiced beef with glazed prunes, toasted almonds, sesame, and pineapple, crowned on a crystal stand by molded sweet seffa layered with dates, walnuts, peaches, and rose petals.',
    captionAr:
      'طبق مغربي احتفالي فاخر يجمع بين اللحم المحمر بالبرقوق والسمسم واللوز المقلي والأناناس، تعلوه سفة مزينة بالتمر والجوز وشرائح الخوخ وبتلات الورد فوق حامل كريستالي.',
  },
  {
    id: 'work-07',
    assetKey: 'work07',
    titleFr: 'Table de Banquet & Chandeliers Dorés en Salle',
    titleEn: 'Grand Banquet Hall Table & Gold Candelabra Styling',
    titleAr: 'تنسيق موائد القاعة والشمعدانات الذهبية',
    captionFr:
      'Scénographie complète de réception avec chandeliers dorés à bougies en marbre noir, centre floral de roses rouges et blanches, coupes de fruits secs, macarons, tartelettes aux fruits et service en salle.',
    captionEn:
      'Complete reception table styling featuring black-marble and gold five-arm glowing candelabras, red-and-white floral arrangements, crystal bowls of roasted nuts and macarons, fruit tartlets, and formal table service.',
    captionAr:
      'إعداد متكامل لموائد الاستقبال بشمعدانات ذهبية مضاءة، باقات ورود حمراء وبيضاء، كؤوس فواكه جافة وماكارون وتارتليت الفواكه مع خدمة راقية داخل القاعة.',
  },
  {
    id: 'work-08',
    assetKey: 'work08',
    titleFr: 'Duo de Pastillas Royales : Poulet-Amandes & Fruits de Mer',
    titleEn: 'Royal Pastilla Duo: Almond-Pistachio & Seafood',
    titleAr: 'ثنائي البسطيلة الملكية: الدجاج باللوز وفواكه البحر',
    captionFr:
      'Alliance de deux grands classiques servis sur plateaux en argent : pastilla sucrée-salée garnie de pistaches, amandes effilées et pétales de rose, accompagnée d’une pastilla aux fruits de mer décorée de crevettes, moules et sushis.',
    captionEn:
      'Two signature rectangular Moroccan pastillas on silver platters: sweet-and-savory chicken pastilla topped with crushed pistachios, toasted almonds, and violet rose petals paired with a seafood pastilla crowned with prawns, mussels, and sushi.',
    captionAr:
      'تقديم فاخر لبسطيلة الدجاج واللوز المزينة بالفستق واللوز المحمص وبتلات الورد البنفسجية، إلى جانب بسطيلة فواكه البحر المزينة بالقمرون وبلح البحر والسوشي.',
  },
  {
    id: 'work-09',
    assetKey: 'work09',
    titleFr: 'Pastilla Royale aux Fruits de Mer & Garniture Sushi',
    titleEn: 'Royal Seafood Pastilla with Prawns & Sushi Garnish',
    titleAr: 'بسطيلة فواكه البحر الملكية بتزيين السوشي',
    captionFr:
      'Pastilla dorée et croustillante aux fruits de mer nappée de fromage râpé, généreusement couronnée de grosses crevettes, moules noires, nigiris au saumon, makis et rondelles de citron frais.',
    captionEn:
      'Crispy golden seafood pastilla layered with grated cheese and richly garnished with king prawns, black mussels, salmon nigiri, sushi rolls, and fresh lemon wedges.',
    captionAr:
      'بسطيلة ذهبية مقرمشة محشوة بفواكه البحر ومزينة بالجبن المبشور والقمرون الملكي وبلح البحر وقطع السوشي والسلمون وشرائح الليمون الطازج.',
  },
  {
    id: 'work-10',
    assetKey: 'work10',
    titleFr: 'Buffet Salé Prestige : Mini-Burgers & Nids Croustillants',
    titleEn: 'Prestige Savory Cocktail Buffet: Mini Burgers & Crispy Nests',
    titleAr: 'بوفيه المملحات الفاخرة: ميني برغر وأعشاش مقرمشة',
    captionFr:
      'Plateaux d’amuse-bouches salés pour cocktails et réceptions : mini-burgers moelleux au sésame et tomates cerises, nids de kadaïf croustillants au fromage frais, pavot et surimi, et mini-quiches dorées.',
    captionEn:
      'Silver trays brimming with reception finger food: sesame-seed mini cheeseburgers skewered with cherry tomatoes, crispy pastry nests piped with poppy-seed cream cheese and crab, and savory mini quiches.',
    captionAr:
      'صواني فضية مليئة بمقبلات الاستقبال من ميني برغر بالسمسم والطماطم الكرزية، أعشاش الكنافة المقرمشة بالجبن الكريمي وبذور الخشخاش والسوريمي، وميني كيش محمر.',
  },
  {
    id: 'work-11',
    assetKey: 'work11',
    titleFr: 'Table d’Accueil Marocaine : Dattes Majhoul & Cerneaux de Noix',
    titleEn: 'Traditional Moroccan Welcome Table: Medjool Dates & Walnuts',
    titleAr: 'طاولة الاستقبال المغربية: تمور المجهول والجوز',
    captionFr:
      'Accueil traditionnel raffiné composé d’un grand plat marocain brodé garni de dattes Majhoul, boutons de rose et cerneaux de noix, sublimé par des bougies parfumées au jasmin et un bouquet floral.',
    captionEn:
      'Warm ceremonial welcome featuring a footed embroidered Moroccan dish piled with Medjool dates, rosebuds, and whole walnuts, framed by glowing jasmine candles and fresh flowers.',
    captionAr:
      'استقبال تقليدي دافئ يتوسطه طبق مغربي مطرز مليء بتمور المجهول وورود مجففة وأنصاف الجوز، محاط بشموع الياسمين المضيئة وباقة زهور أنيقة.',
  },
  {
    id: 'work-12',
    assetKey: 'work12',
    titleFr: 'Méchoui Royal d’Agneau & Jardinière de Légumes',
    titleEn: 'Royal Roasted Lamb Méchoui & Seasoned Vegetables',
    titleAr: 'المشوي الملكي مع تشكيلة الخضر المتبلة',
    captionFr:
      'Généreux plat de méchoui d’agneau rôti lentement et fondant, entouré de brocolis, carottes, haricots verts, pommes de terre persillées, tomates cerises, briouates croustillantes, brochettes apéritives, cumin et fleur de sel.',
    captionEn:
      'Tender slow-roasted Moroccan lamb platter surrounded by steamed broccoli, glazed carrots, green beans, herbed potatoes, cherry tomatoes, crispy briouats, cheese-olive skewers, cumin, and sea salt.',
    captionAr:
      'طبق ضيافة فاخر من لحم الخروف المشوي ببطء محاط بالبروكلي والجزر والفاصوليا الخضراء والبطاطس بالأعشاب والطماطم الكرزية، مع بريوات مقرمشة ومقبلات الجبن والزيتون والكمون والملح.',
  },
  {
    id: 'work-13',
    assetKey: 'work13',
    titleFr: 'Service de Table : Pastillas Cérémoniales Terre & Mer',
    titleEn: 'Ceremonial Land & Sea Pastilla Table Presentation',
    titleAr: 'تقديم المائدة: بسطيلة الدجاج وفواكه البحر',
    captionFr:
      'Présentation symétrique de nos deux pastillas sur table de gala : à gauche, pastilla au poulet et amandes grillées ornée de briouates et d’un nid d’œufs de caille ; à droite, pastilla aux fruits de mer garnie de crevettes et moules.',
    captionEn:
      'Twin rectangular pastillas plated for formal table service: spiced chicken and roasted almond pastilla topped with crispy briouats and a quail-egg nest alongside a seafood pastilla crowned with king prawns, mussels, and lemon.',
    captionAr:
      'تقديم متناسق على مائدة الحفل يجمع بين بسطيلة الدجاج واللوز المحمص المزينة بالبريوات وعش بيض السمان، وبسطيلة فواكه البحر بالقمرون وبلح البحر وشرائح الليمون.',
  },
  {
    id: 'work-14',
    assetKey: 'work14',
    titleFr: 'Plateau de Jus Frais Naturels aux Fruits',
    titleEn: 'Chilled Fresh Fruit Reception Juices',
    titleAr: 'صينية العصائر الطبيعية الطازجة للاستقبال',
    captionFr:
      'Service de bienvenue rafraîchissant en verres à pied : assortiment coloré de jus frais maison aux fruits rouges et pitaya, mangue-pêche dorée et onctueux mélange avocat-amandes.',
    captionEn:
      'Vibrant hand-served silver tray of freshly pressed stemmed glasses: magenta dragon-fruit berry blend, golden mango-peach nectar, and creamy avocado-almond juice.',
    captionAr:
      'تشكيلة منعشة من العصائر الطبيعية المحضرة في المنزل مقدمة في كؤوس أنيقة: عصير فاكهة التنين والتوت، وعصير المانجو والخوخ الذهبي، وعصير الأفوكادو الكريمي باللوز.',
  },
  {
    id: 'work-15',
    assetKey: 'work15',
    titleFr: 'Table de Gala Illuminée : Carafes de Jus & Douceurs',
    titleEn: 'Candlelit Gala Table Setting with Fresh Juice Carafes',
    titleAr: 'مائدة حفل فاخرة بالشموع وأباريق العصير',
    captionFr:
      'Table de réception dressée avec vaisselle à liseré doré, bougies hautes, carafes en cristal de jus frais rouges et agrumes, macarons pastel, amandes grillées et eau minérale.',
    captionEn:
      'Formal gold-rimmed tableware accented by tall taper candles, crystal decanters of freshly pressed red berry and citrus juices, pastel macarons, roasted almonds, and floral arrangements.',
    captionAr:
      'مائدة استقبال متكاملة بأوانٍ مذهبة وشموع طويلة، أباريق كريستالية للعصائر الطبيعية الطازجة، ماكارون بألوان ناعمة، لوز محمص وتنسيق زهور راقٍ.',
  },
  {
    id: 'work-16',
    assetKey: 'work16',
    titleFr: 'Assortiment de Sushis sur Plateau Doré Martelé',
    titleEn: 'Assorted Sushi Platter on Hammered Gold Tray',
    titleAr: 'طبق السوشي المتنوع على صينية ذهبية',
    captionFr:
      'Sélection fraîche et colorée de California rolls à l’avocat, uramakis au sésame noir, rolls aux œufs de poisson rouges et makis classiques au nori, dressée sur un plat doré martelé.',
    captionEn:
      'Freshly rolled reception sushi featuring sliced avocado California rolls, black sesame uramaki, red tobiko rolls, and classic nori maki plated on a hammered gold square dish.',
    captionAr:
      'تشكيلة طازجة وملونة من رولات كاليفورنيا بالأفوكادو، وأوراماكي بالسمسم الأسود، ورولات التوبيكو الأحمر، والماكي الكلاسيكي، مقدمة على طبق ذهبي مزخرف.',
  },
  {
    id: 'work-17',
    assetKey: 'work17',
    titleFr: 'Art de la Table Complet : Sushis, Macarons & Fekkas Salés',
    titleEn: 'Complete Reception Table: Sushi, Macarons & Moroccan Savories',
    titleAr: 'تنسيق المائدة الكامل: السوشي والماكارون والمملحات المغربية',
    captionFr:
      'Vue d’ensemble d’une table de réception mêlant sushis et sauce soja, fekkas salés marocains aux amandes et graines, macarons fins, fruits secs en coupes de cristal, carafes de jus et chandelier doré.',
    captionEn:
      'Overhead banquet styling uniting assorted sushi with soy sauce, crisp Moroccan savory almond crackers, French macarons, crystal bowls of roasted nuts, fresh juice decanters, and glowing candlelight.',
    captionAr:
      'نظرة شاملة لمائدة استقبال غنية تجمع بين طبق السوشي، والفقاص المالح المغربي باللوز والبذور، والماكارون، وكؤوس الفواكه الجافة، وأباريق العصير الطازج والشمعدانات.',
  },
  {
    id: 'work-18',
    assetKey: 'work18',
    titleFr: 'Plateau Baroque de Mignardises Chocolat & Fruits Rouges',
    titleEn: 'Baroque Gold Tray of Chocolate & Red Berry Mignardises',
    titleAr: 'صينية ذهبية فاخرة لحلويات الشوكولاتة والفواكه الحمراء',
    captionFr:
      'Assortiment généreux sur plateau miroir baroque doré : gâteaux opéra chocolat-noix, tartelettes ganache-noisette, carrés coco-chocolat, dômes miroir aux fruits rouges, dômes citron et rosaces chocolat au lait.',
    captionEn:
      'Ornate gold-rimmed mirror platter filled with layered dark chocolate cakes, hazelnut ganache tartlets, coconut-chocolate slices, glossy crimson berry domes, lemon curd domes, and milk chocolate rosettes.',
    captionAr:
      'صينية مرآة ذهبية مزخرفة تضم كعكات الشوكولاتة بطبقات متعددة، تارتليت الغاناش بالبندق، مربعات جوز الهند والشوكولاتة، قباب التوت الأحمر اللامعة، قباب الليمون وورود الشوكولاتة بالحليب.',
  },
  {
    id: 'work-19',
    assetKey: 'work19',
    titleFr: 'Pièce Montée de Fiançailles à Trois Étages',
    titleEn: 'Three-Tier Pearl & Sugar-Petal Engagement Cake',
    titleAr: 'كعكة خطوبة فاخرة بثلاثة طوابق',
    captionFr:
      'Gâteau cérémonial blanc nacré à trois étages orné de pétales en sucre, perles blanches, initiales dorées et alliances au sommet, présenté avec le coffret personnalisé Dar Meknassia Traiteur.',
    captionEn:
      'Elegant three-tier ivory celebration cake adorned with delicate white sugar petals, edible pearls, gold initials, and a golden wedding-rings topper, styled beside the custom Dar Meknassia Traiteur box.',
    captionAr:
      'كعكة احتفالية بيضاء بثلاثة طوابق مزينة ببتلات السكر الرقيقة ولآلئ اللؤلؤ البيضاء وحروف ذهبية وخواتم الزفاف في القمة، مع علبة مناديل مخصصة تحمل شعار دار مكناسية للتموين.',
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
  headerCta: string;
  callUsBtn: string;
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
  galleryEmptyTitle: string;
  galleryEmptyText: string;
  viewFullGallery: string;
  corporateBannerKicker: string;
  corporateBannerTitle: string;
  corporateBannerText: string;
  corporateBannerCta: string;
  finalCtaTitle: string;
  finalCtaText: string;
  finalCtaButton: string;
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
    headerCta: 'Demander un devis',
    callUsBtn: 'Appeler maintenant',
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
    galleryKicker: 'Nos réalisations',
    galleryTitle: 'Nos réalisations',
    gallerySubtitle:
      'Découvrez en images nos réceptions, tables d’honneur, pastillas royales, méchouis, buffets salés, sushis, mignardises et pièces montées signés Dar Meknassia.',
    galleryEmptyTitle: 'Nouvelles réalisations en préparation',
    galleryEmptyText:
      'Nos prochaines réalisations photographiques seront bientôt publiées ici.',
    viewFullGallery: 'Voir la page Nos réalisations',
    corporateBannerKicker: 'Espace Professionnels',
    corporateBannerTitle: 'Des solutions de restauration pour les professionnels.',
    corporateBannerText:
      'Centres d’appels, banques, cliniques et entreprises : Dar Meknassia conçoit des boxes repas organisées et des prestations adaptées au rythme de vos équipes.',
    corporateBannerCta: 'Découvrir l’offre entreprise',
    finalCtaTitle: 'Préparons ensemble votre prochaine réception ou commande.',
    finalCtaText:
      'Partagez-nous la nature de votre événement, la date souhaitée ou vos besoins professionnels. Notre équipe vous répond rapidement par téléphone ou via notre formulaire.',
    finalCtaButton: 'Demander un devis',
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
    galleryPageTitle: 'Nos réalisations',
    galleryPageSubtitle:
      'Plats de cérémonie marocains, tables de gala, buffets salés, mignardises, fruits sculptés et pièces montées réalisés par Traiteur Dar Meknassia.',
    contactPageTitle: 'Contact & Demande de devis',
    contactPageSubtitle:
      'Nous sommes à votre écoute à Salé Al Jadida pour toute demande de prestation, commande spéciale ou partenariat entreprise.',
    contactInfoTitle: 'Coordonnées directes',
    phoneLabel: 'Téléphone',
    addressLabel: 'Adresse',
    socialLabel: 'Suivez-nous',
    mapTitle: 'Localisation — Salé Al Jadida',
    openInMaps: 'Ouvrir dans Google Maps',
    contactFormTitle: 'Envoyer une demande de devis',
    contactFormSubtitle:
      'Complétez le formulaire ci-dessous pour préparer votre demande personnalisée.',
    submissionNotice:
      'Après validation, votre récapitulatif structuré s’affiche immédiatement pour être copié ou transmis par téléphone au 06 03 24 76 26.',
    copySummary: 'Copier le récapitulatif',
    copied: 'Récapitulatif copié',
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
    headerCta: 'Request a quote',
    callUsBtn: 'Call Now',
    followUs: 'Social Media',
    introKicker: 'Maison Dar Meknassia',
    introTitle: 'Moroccan hospitality crafted for your receptions and orders.',
    introText1:
      'Based in Salé Al Jadida, Dar Meknassia is a Moroccan catering house dedicated to authentic cuisine, private event hospitality, custom orders, and professional meal solutions.',
    introText2:
      'Every service is approached with precision and refinement — from ceremonial dishes and buffet styling to celebration cakes and neatly packaged meal boxes for corporate teams.',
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
    galleryKicker: 'Portfolio · Dar Meknassia',
    galleryTitle: 'Our Work',
    gallerySubtitle:
      'Explore our real event receptions, royal Moroccan pastillas, slow-roasted méchoui, savory cocktail buffets, sushi trays, gourmet mignardises, and tiered celebration cakes.',
    galleryEmptyTitle: 'New Creations Coming Soon',
    galleryEmptyText:
      'Our latest reception tables, ceremonial dishes, and pastry creations will appear here soon.',
    viewFullGallery: 'Explore Our Work',
    corporateBannerKicker: 'Corporate Solutions',
    corporateBannerTitle: 'Catering solutions tailored for professionals.',
    corporateBannerText:
      'Call centers, banks, clinics, and businesses: Dar Meknassia prepares organized meal boxes and catering services matched to your team’s schedule.',
    corporateBannerCta: 'Explore Corporate Catering',
    finalCtaTitle: 'Let us prepare your next reception or custom order.',
    finalCtaText:
      'Share the nature of your event, your desired date, or your corporate needs. Our team responds promptly by phone or through our quotation form.',
    finalCtaButton: 'Request a Quote',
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
    galleryPageTitle: 'Our Work',
    galleryPageSubtitle:
      'A showcase of receptions, table styling, ceremonial Moroccan dishes, savory buffets, gourmet pastries, and celebration cakes crafted by Dar Meknassia.',
    contactPageTitle: 'Contact & Quotation',
    contactPageSubtitle:
      'We are at your service in Salé Al Jadida for event catering, custom orders, and corporate partnerships.',
    contactInfoTitle: 'Direct Contact Information',
    phoneLabel: 'Phone',
    addressLabel: 'Address',
    socialLabel: 'Follow Us',
    mapTitle: 'Location — Salé Al Jadida',
    openInMaps: 'Open in Google Maps',
    contactFormTitle: 'Send a Quotation Request',
    contactFormSubtitle: 'Complete the form below to prepare your personalized inquiry.',
    submissionNotice:
      'Upon submission, your structured inquiry summary appears immediately so you can copy it or call us directly at 06 03 24 76 26.',
    copySummary: 'Copy Summary',
    copied: 'Summary Copied',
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
    headerCta: 'طلب عرض سعر',
    callUsBtn: 'اتصلوا بنا الآن',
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
    galleryKicker: 'توقيع دار مكناسية',
    galleryTitle: 'أعمالنا',
    gallerySubtitle:
      'اكتشفوا في الصور نماذج حقيقية من موائد الاستقبال، البسطيلة الملكية، المشوي، بوفيه المملحات، السوشي، الحلويات العصرية وكعكات الخطوبة من إنجاز دار مكناسية.',
    galleryEmptyTitle: 'أعمال جديدة قيد الإعداد',
    galleryEmptyText:
      'سيتم إضافة صور جديدة لأحدث حفلاتنا وتجهيزاتنا قريباً.',
    viewFullGallery: 'استكشاف صفحة أعمالنا',
    corporateBannerKicker: 'فضاء المؤسسات',
    corporateBannerTitle: 'حلول تموين متكاملة للمؤسسات والمهنيين.',
    corporateBannerText:
      'مراكز النداء، البنوك، المصحات والشركات: توفر دار مكناسية علب وجبات منظمة وخدمات تموين تتناسب مع إيقاع عمل فرقكم.',
    corporateBannerCta: 'اكتشفوا عروض الشركات',
    finalCtaTitle: 'لنخطط معاً لمناسبتكم أو طلبكم القادم.',
    finalCtaText:
      'شاركونا نوع المناسبة، التاريخ المطلوب أو احتياجات مؤسستكم، وسيتواصل معكم فريقنا بسرعة عبر الهاتف أو استمارة الطلب.',
    finalCtaButton: 'طلب عرض سعر',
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
    galleryPageTitle: 'أعمالنا',
    galleryPageSubtitle:
      'تشكيلة من موائد الاستقبال الفاخرة والأطباق المغربية الأصيلة وبوفيهات المملحات والحلويات وكعكات المناسبات من إنجاز دار مكناسية.',
    contactPageTitle: 'اتصل بنا وطلب عرض السعر',
    contactPageSubtitle:
      'يسعدنا استقبال تواصلكم في سلا الجديدة لجميع طلبات المناسبات والطلبات الخاصة وتموين الشركات.',
    contactInfoTitle: 'معلومات التواصل المباشر',
    phoneLabel: 'الهاتف',
    addressLabel: 'العنوان',
    socialLabel: 'تابعونا على',
    mapTitle: 'الموقع على الخريطة — سلا الجديدة',
    openInMaps: 'فتح في خرائط جوجل',
    contactFormTitle: 'إرسال طلب عرض سعر',
    contactFormSubtitle: 'املأوا الاستمارة التالية لإعداد طلبكم بشكل واضح ومفصل.',
    submissionNotice:
      'عند تأكيد الطلب، يظهر ملخص طلبكم الكامل مباشرة لنسخه أو التواصل معنا هاتفياً على الرقم 06 03 24 76 26.',
    copySummary: 'نسخ ملخص الطلب',
    copied: 'تم النسخ',
    footerTagline: 'فن الضيافة، وأصالة المذاق.',
    footerNavTitle: 'روابط سريعة',
    footerContactTitle: 'تواصل معنا',
    footerRights: 'جميع الحقوق محفوظة.',
  },
};
