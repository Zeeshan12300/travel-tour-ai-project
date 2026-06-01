export interface Destination {
  id: string;
  slug: string;
  title: string;
  region: string;
  province: string;
  description: string;
  shortDescription: string;
  bestTime: string;
  howToReach: string;
  highlights: string[];
  image: string;
  gallery: string[];
  category: string;
  rating: number;
  duration: string;
  difficulty: string;
  elevation?: string;
}

export const destinations: Destination[] = [
  {
    id: '1',
    slug: 'hunza-valley',
    title: 'Hunza Valley',
    region: 'Gilgit-Baltistan',
    province: 'Gilgit-Baltistan',
    description: 'Hunza Valley is one of the most breathtaking destinations in Pakistan, nestled in the Karakoram mountain range. With towering peaks, ancient forts, and warm hospitality of the locals, Hunza offers an unforgettable experience. The valley is home to Rakaposhi, one of the most beautiful mountains in the world, along with the historic Baltit and Altit forts.',
    shortDescription: 'A paradise nestled in the Karakoram, famous for its stunning peaks, ancient forts, and warm people.',
    bestTime: 'March to November',
    howToReach: 'Drive via Karakoram Highway (KKH) from Islamabad — approx. 15 hours. Fly to Gilgit then drive 2 hours.',
    highlights: ['Baltit Fort', 'Attabad Lake', 'Rakaposhi View', 'Khunjerab Pass', 'Eagle Nest Viewpoint'],
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1536599018102-9f803c140fc1?w=800&q=80',
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80',
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&q=80',
    ],
    category: 'Mountains',
    rating: 4.9,
    duration: '5-7 days',
    difficulty: 'Moderate',
    elevation: '2,438m',
  },
  {
    id: '2',
    slug: 'lahore',
    title: 'Lahore',
    region: 'Punjab',
    province: 'Punjab',
    description: 'Lahore, the cultural capital of Pakistan, is a city that breathes history. From the magnificent Badshahi Mosque to the grandeur of Lahore Fort, from the bustling streets of the Walled City to the colonial architecture of the Mall Road — Lahore is a feast for the senses. The food scene is legendary, with steaming karahi, crispy samosas, and rich nihari.',
    shortDescription: 'Pakistan\'s cultural capital — a city of Mughal grandeur, vibrant bazaars, and legendary cuisine.',
    bestTime: 'October to March',
    howToReach: 'Allama Iqbal International Airport has direct flights from major cities. Well connected by motorway from Islamabad.',
    highlights: ['Badshahi Mosque', 'Lahore Fort', 'Shalimar Gardens', 'Food Street', 'Walled City'],
    image: 'https://images.unsplash.com/photo-1542435503-956c469947f6?w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=800&q=80',
      'https://images.unsplash.com/photo-1564507592333-c60657eea523?w=800&q=80',
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80',
    ],
    category: 'Heritage',
    rating: 4.8,
    duration: '3-4 days',
    difficulty: 'Easy',
  },
  {
    id: '3',
    slug: 'fairy-meadows',
    title: 'Fairy Meadows',
    region: 'Gilgit-Baltistan',
    province: 'Gilgit-Baltistan',
    description: 'Fairy Meadows is a lush green plateau at the base of Nanga Parbat, the 9th highest mountain in the world. Accessible only by a thrilling jeep ride on one of the world\'s most dangerous roads followed by a 3-hour trek, this magical meadow rewards adventurers with jaw-dropping views of the "Killer Mountain". Camping here under a sky filled with stars is an experience that stays with you forever.',
    shortDescription: 'A magical alpine meadow at the foot of Nanga Parbat — the world\'s most spectacular basecamp.',
    bestTime: 'May to October',
    howToReach: 'Drive to Raikot Bridge on KKH, then jeep ride to Tatto Village, then 3-hour trek to meadows.',
    highlights: ['Nanga Parbat Views', 'Nanga Parbat Base Camp Trek', 'Star Gazing', 'Wildflowers', 'Camping'],
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&q=80',
      'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&q=80',
      'https://images.unsplash.com/photo-1539302741-2fc1e4f6f5e5?w=800&q=80',
    ],
    category: 'Trekking',
    rating: 4.9,
    duration: '3-5 days',
    difficulty: 'Challenging',
    elevation: '3,300m',
  },
  {
    id: '4',
    slug: 'mohenjo-daro',
    title: 'Mohenjo-daro',
    region: 'Sindh',
    province: 'Sindh',
    description: 'Mohenjo-daro is one of the largest and best-preserved urban settlements of the ancient Indus Valley Civilization, dating back to 2500 BCE. A UNESCO World Heritage Site, it offers a rare glimpse into one of the world\'s earliest and most sophisticated civilizations. The Great Bath, granary, and carefully planned streets tell the story of a people who thrived nearly 5,000 years ago.',
    shortDescription: 'Walk through a 5,000-year-old city — one of humanity\'s greatest ancient civilizations.',
    bestTime: 'November to February',
    howToReach: 'Fly to Sukkur or Mohenjo-daro Airport (seasonal). Drive from Larkana — 30km.',
    highlights: ['Great Bath', 'Assembly Hall', 'Museum', 'Ancient Streets', 'UNESCO Heritage Status'],
    image: 'https://images.unsplash.com/photo-1548013146-72479768bada?w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1555400038-63f5ba517a47?w=800&q=80',
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80',
      'https://images.unsplash.com/photo-1564507592333-c60657eea523?w=800&q=80',
    ],
    category: 'Heritage',
    rating: 4.7,
    duration: '1-2 days',
    difficulty: 'Easy',
  },
  {
    id: '5',
    slug: 'skardu',
    title: 'Skardu',
    region: 'Gilgit-Baltistan',
    province: 'Gilgit-Baltistan',
    description: 'Skardu is the gateway to the world\'s greatest concentration of high peaks, including K2 — the second highest mountain on Earth. Surrounded by majestic mountains and the mighty Indus River, Skardu offers incredible trekking, the otherworldly Katpana Desert (the world\'s highest cold desert), the ancient Skardu Fort, and the serene Shangrila Resort. It is truly where the sky meets the earth.',
    shortDescription: 'Gateway to K2 and the Karakoram — where cold deserts and glaciers share the same horizon.',
    bestTime: 'April to October',
    howToReach: 'Fly from Islamabad to Skardu Airport (45 min). Also driveable via KKH — approx. 18 hours.',
    highlights: ['K2 Base Camp', 'Shangrila Resort', 'Katpana Desert', 'Deosai Plains', 'Satpara Lake'],
    image: 'https://images.unsplash.com/photo-1539302741-2fc1e4f6f5e5?w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&q=80',
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80',
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&q=80',
    ],
    category: 'Adventure',
    rating: 4.9,
    duration: '7-10 days',
    difficulty: 'Challenging',
    elevation: '2,228m',
  },
  {
    id: '6',
    slug: 'swat-valley',
    title: 'Swat Valley',
    region: 'Khyber Pakhtunkhwa',
    province: 'KPK',
    description: 'Swat Valley, often called the "Switzerland of Pakistan," is a lush green paradise in the Khyber Pakhtunkhwa province. The valley is blessed with crystal-clear rivers, dense pine forests, and snow-capped peaks. From the ancient Buddhist ruins of Butkara Stupa to the scenic Kalam Valley, Swat offers an unparalleled blend of natural beauty and rich history.',
    shortDescription: 'The Switzerland of Pakistan — verdant valleys, crystal rivers, and ancient Buddhist heritage.',
    bestTime: 'April to October',
    howToReach: 'Drive from Islamabad via Motorway M-1 to Swabi, then to Swat — approx. 5 hours.',
    highlights: ['Kalam Valley', 'Malam Jabba Ski Resort', 'Butkara Stupa', 'Mahodand Lake', 'Swat River'],
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80',
      'https://images.unsplash.com/photo-1539302741-2fc1e4f6f5e5?w=800&q=80',
      'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&q=80',
    ],
    category: 'Nature',
    rating: 4.7,
    duration: '4-6 days',
    difficulty: 'Easy',
  },
];

export const blogPosts = [
  {
    id: '1',
    slug: 'best-time-visit-pakistan',
    title: 'Best Time to Visit Pakistan: A Month-by-Month Guide',
    excerpt: 'Pakistan\'s diverse geography means every season offers something unique. From the wildflower blooms of spring in Hunza to the golden autumns of Swat, here\'s your complete seasonal guide.',
    author: 'Explore Pakistan Team',
    date: '2026-04-15',
    readTime: '8 min read',
    category: 'Travel Tips',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80',
  },
  {
    id: '2',
    slug: 'karakoram-highway-guide',
    title: 'Driving the Karakoram Highway: The Complete Road Trip Guide',
    excerpt: 'The KKH is one of the world\'s most spectacular road journeys, stretching from Islamabad to the Chinese border through some of Earth\'s most dramatic scenery.',
    author: 'Ali Hassan',
    date: '2026-03-22',
    readTime: '12 min read',
    category: 'Road Trips',
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&q=80',
  },
  {
    id: '3',
    slug: 'pakistan-food-guide',
    title: 'A Food Lover\'s Guide to Pakistan: 20 Must-Try Dishes',
    excerpt: 'From the smoky charcoal karahi of Lahore\'s food street to the hearty chapshuro of Gilgit-Baltistan, Pakistani cuisine is as diverse as its landscape.',
    author: 'Fatima Khan',
    date: '2026-03-10',
    readTime: '10 min read',
    category: 'Food & Culture',
    image: 'https://images.unsplash.com/photo-1542435503-956c469947f6?w=800&q=80',
  },
];

export const categories = ['All', 'Mountains', 'Heritage', 'Trekking', 'Adventure', 'Nature'];

export const regions = ['All Regions', 'Gilgit-Baltistan', 'Punjab', 'Sindh', 'KPK', 'Balochistan'];
