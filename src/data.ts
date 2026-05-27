import { Amenity, Review, Attraction, GalleryItem } from './types';

export const AMENITIES: Amenity[] = [
  {
    id: 'pool',
    title: 'Private Pool',
    description: 'Unobstructed views of Pawna Lake',
    category: 'leisure'
  },
  {
    id: 'bedrooms',
    title: '3 Lake-View Bedrooms',
    description: 'AC, attached baths, double beds',
    category: 'core'
  },
  {
    id: 'jbl',
    title: 'JBL Sound System',
    description: 'Because ambiance is everything',
    category: 'leisure'
  },
  {
    id: 'kitchen',
    title: 'Fully Equipped Kitchen',
    description: 'Cook in or order in — your choice',
    category: 'core'
  },
  {
    id: 'wifi',
    title: 'Free High-Speed Wi-Fi',
    description: 'Stay connected or disconnect entirely',
    category: 'comfort'
  },
  {
    id: 'pets',
    title: 'Pet Friendly',
    description: 'Bring your furry companions along',
    category: 'comfort'
  },
  {
    id: 'lights',
    title: 'Evening Ambiance Lights',
    description: 'Magic hour, every hour',
    category: 'leisure'
  },
  {
    id: 'resort',
    title: 'Resort Access Included',
    description: 'Complimentary access to Natural Lake Pawna Resort',
    category: 'comfort'
  },
  {
    id: 'parking',
    title: 'Free Parking',
    description: "Ample space for your group's vehicles",
    category: 'comfort'
  },
  {
    id: 'meals',
    title: 'Meal Packages Available',
    description: 'Veg & non-veg, buffet & à la carte',
    category: 'core'
  },
  {
    id: 'backup',
    title: 'Power Backup',
    description: 'Inverter for uninterrupted comfort',
    category: 'comfort'
  },
  {
    id: 'caretaker',
    title: 'Caretaker On-Site',
    description: 'Always available, never intrusive',
    category: 'core'
  }
];

export const REVIEWS: Review[] = [
  {
    id: '1',
    author: 'Ritu Tiwari',
    rating: 5,
    tagline: 'Quiet getaway with beautiful lake views!',
    text: 'Amazing quiet place to enjoy with friends and family. Really beautiful property and well maintained with services such as JBL speakers, fully functional kitchen and swimming pool. Evening time it is very beautiful with all the lights and the lake view. Must for vacation in a quiet place.',
    date: 'April 2026'
  },
  {
    id: '2',
    author: 'Gautam Jagasia',
    rating: 5,
    tagline: 'Mesmerizing property for special occasions',
    text: 'This mesmerizing property has an amazing view of the Pawna Lake with private pool. Its a perfect place to celebrate your special occasions.',
    date: 'May 2026'
  },
  {
    id: '3',
    author: 'TUSHAR MAHORE',
    rating: 5,
    tagline: 'Nice stay',
    text: 'Nice stay. Extremely comfortable hospitality, gorgeous backdrop, and direct access to Pawna Lake. Truly beautiful setup.',
    date: 'March 2026'
  },
  {
    id: '4',
    author: 'Sachin Bijwe',
    rating: 4, // Packaged gracefully but realistically in 4-star format with the feedback highlighted
    tagline: 'Unbeatable Location & Sunset Glow',
    text: 'Good location and peaceful atmosphere. Service was okay and we feel the meal catering has potential for improvement, but the gorgeous view of Pawna Lake and the private pool easily make up for it.',
    date: 'February 2026'
  }
];

export const ATTRACTIONS: Attraction[] = [
  {
    name: 'Pawna Lake',
    distance: '80 meters',
    duration: '1 min walk',
    iconType: 'lake'
  },
  {
    name: 'Tung Fort',
    distance: '11.5 km',
    duration: '22 min drive',
    iconType: 'fort'
  },
  {
    name: 'Tikona Fort',
    distance: '14.2 km',
    duration: '28 min drive',
    iconType: 'fort'
  },
  {
    name: 'Lohagad Fort',
    distance: '15.8 km',
    duration: '35 min drive',
    iconType: 'fort'
  },
  {
    name: 'Tiger Point',
    distance: '13.1 km',
    duration: '18 min drive',
    iconType: 'viewpoint'
  },
  {
    name: 'Lion Point',
    distance: '13.5 km',
    duration: '19 min drive',
    iconType: 'viewpoint'
  },
  {
    name: 'Wet N Joy Water Park',
    distance: '21.0 km',
    duration: '43 min drive',
    iconType: 'fun'
  },
  {
    name: 'Lonavala Railway Station',
    distance: '24.0 km',
    duration: '50 min drive',
    iconType: 'station'
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Sparkling Private Pool at Dusk',
    category: 'pool',
    gradientFrom: '#4A8FA3',
    gradientTo: '#2D5016',
    aspectRatio: 'aspect-video md:col-span-2',
    imageSrc: '/images/gallery-pool-dusk.jpg'
  },
  {
    id: 'gal-2',
    title: 'Master Bedroom with Lake Views',
    category: 'bedrooms',
    gradientFrom: '#EDE8DC',
    gradientTo: '#8B6914',
    aspectRatio: 'aspect-[4/5]',
    imageSrc: '/images/gallery-bedroom-lake-view.jpg'
  },
  {
    id: 'gal-3',
    title: 'Tranquil Pawna Horizon View',
    category: 'views',
    gradientFrom: '#7BA7BC',
    gradientTo: '#9BBFAC',
    aspectRatio: 'aspect-square',
    imageSrc: '/images/gallery-pawna-lake-horizon.jpg'
  },
  {
    id: 'gal-4',
    title: 'Modern Cozy Living Lounge',
    category: 'common',
    gradientFrom: '#EDE8DC',
    gradientTo: '#6B6452',
    aspectRatio: 'aspect-[4/3]',
    imageSrc: '/images/gallery-living-room-lounge.jpg'
  },
  {
    id: 'gal-5',
    title: 'Poolside Dinner Setting & Lights',
    category: 'pool',
    gradientFrom: '#8B6914',
    gradientTo: '#2D5016',
    aspectRatio: 'aspect-square',
    imageSrc: '/images/gallery-poolside-dinner.jpg'
  },
  {
    id: 'gal-6',
    title: 'Alpine Sahyadri Mountains Sunrise',
    category: 'views',
    gradientFrom: '#9BBFAC',
    gradientTo: '#C8B884',
    aspectRatio: 'aspect-video md:col-span-2',
    imageSrc: '/images/gallery-sahyadri-mountain-sunrise.jpg'
  },
  {
    id: 'gal-7',
    title: 'Modern King Suite (AC & Bathtub)',
    category: 'bedrooms',
    gradientFrom: '#EDE8DC',
    gradientTo: '#C8B884',
    aspectRatio: 'aspect-square',
    imageSrc: '/images/gallery-bedroom-king-suite.jpg'
  },
  {
    id: 'gal-8',
    title: 'Fully Furnished Kitchen Space',
    category: 'common',
    gradientFrom: '#EDE8DC',
    gradientTo: '#9BBFAC',
    aspectRatio: 'aspect-[4/5]',
    imageSrc: '/images/gallery-kitchen.jpg'
  },
  {
    id: 'gal-9',
    title: 'Caretaker Reception & Entrance',
    category: 'common',
    gradientFrom: '#6B6452',
    gradientTo: '#1C1A14',
    aspectRatio: 'aspect-square',
    imageSrc: '/images/gallery-villa-entrance.jpg'
  },
  {
    id: 'gal-10',
    title: 'Evening Ambiance String Lights',
    category: 'views',
    gradientFrom: '#8B6914',
    gradientTo: '#1C1A14',
    aspectRatio: 'aspect-video md:col-span-2',
    imageSrc: '/images/gallery-evening-villa-lighting.jpg'
  },
  {
    id: 'gal-11',
    title: 'Inviting Pool Layout with Muted Teal',
    category: 'pool',
    gradientFrom: '#4A8FA3',
    gradientTo: '#EDE8DC',
    aspectRatio: 'aspect-[4/3]',
    imageSrc: '/images/gallery-pool-muted-teal.jpg'
  },
  {
    id: 'gal-12',
    title: 'Modern Bathrooms with Geysers',
    category: 'bedrooms',
    gradientFrom: '#C8B884',
    gradientTo: '#6B6452',
    aspectRatio: 'aspect-[4/5]',
    imageSrc: '/images/gallery-bathroom.jpg'
  }
];
