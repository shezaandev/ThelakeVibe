export interface Amenity {
  id: string;
  title: string;
  description: string;
  category: 'core' | 'comfort' | 'leisure';
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  text: string;
  tagline?: string;
  date?: string;
}

export interface Attraction {
  name: string;
  distance: string;
  duration: string;
  iconType: 'lake' | 'fort' | 'viewpoint' | 'fun' | 'station';
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'all' | 'pool' | 'bedrooms' | 'views' | 'common';
  gradientFrom: string;
  gradientTo: string;
  aspectRatio: string; // e.g. "aspect-video", "aspect-[4/5]", "aspect-square"
  imageSrc: string;
}
