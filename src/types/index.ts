export type Language = 'fr' | 'en' | 'ar';

export type PageId =
  | 'home'
  | 'about'
  | 'services'
  | 'gallery'
  | 'corporate'
  | 'contact';

export type ServiceSlug =
  | 'mariages'
  | 'fiancailles'
  | 'akika'
  | 'anniversaires'
  | 'deuil'
  | 'soutenance'
  | 'commandes-speciales';

export interface MediaAsset {
  id: string;
  filename: string;
  src: string;
  type: 'image' | 'video';
  aspectRatio: string;
  fit?: 'cover' | 'contain';
  labelFr: string;
  labelEn: string;
  labelAr: string;
}

export interface GalleryItem {
  id: string;
  assetKey: string;
  titleFr: string;
  titleEn: string;
  titleAr: string;
  captionFr: string;
  captionEn: string;
  captionAr: string;
  span?: 'wide' | 'tall' | 'standard';
}

export interface VideoReelItem {
  id: string;
  src: string;
  poster: string;
  durationLabel: string;
  titleFr: string;
  titleEn: string;
  titleAr: string;
  captionFr: string;
  captionEn: string;
  captionAr: string;
}
