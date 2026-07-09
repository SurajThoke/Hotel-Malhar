import { MenuItem, Specialty, GalleryItem, Review } from './types';

export const SPECIALTIES: Specialty[] = [
  {
    id: 'khandeshi',
    title: 'Khandeshi Specials',
    marathiTitle: 'खानदेशी विशेष',
    description: 'Experience the authentic, fiery flavors of Khandesh with our signature Shev Bhaji, Vangyache Bharit, and rustic Kalna Bhakri.',
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80',
    tag: 'Spicy & Authentic'
  },
  {
    id: 'thali',
    title: 'Maharashtrian Royal Thali',
    marathiTitle: 'शाही महाराष्ट्रीयन थाळी',
    description: 'A grand feast of local delicacies including Puran Poli, Bharli Vangi, dal, curd, sweet shrikhand, pickles, and crispy papad.',
    image: 'https://images.unsplash.com/photo-1585938338392-50a59970d8ee?auto=format&fit=crop&w=800&q=80',
    tag: 'Royal Feast'
  },
  {
    id: 'paneer',
    title: 'Premium Paneer Delights',
    marathiTitle: 'पनीर डिलाइट्स',
    description: 'Soft, melt-in-the-mouth cottage cheese prepared in rich golden butter, creamy tomato gravies, and traditional handi style.',
    image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=800&q=80',
    tag: 'Chef\'s Special'
  },
  {
    id: 'punjabi',
    title: 'Authentic Punjabi Flavors',
    marathiTitle: 'पंजाबी मेजवानी',
    description: 'Rich, robust north Indian curries prepared with freshly grounded spices, served with soft tandoori rotis and premium butter naans.',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80',
    tag: 'Rich & Creamy'
  },
  {
    id: 'south-indian',
    title: 'Crispy South Indian',
    marathiTitle: 'दाक्षिणात्य चव',
    description: 'Crispy golden dosas, soft idlis, and fluffy vadas served with piping hot sambar and freshly ground coconut chutneys.',
    image: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=800&q=80',
    tag: 'Light & Crisp'
  },
  {
    id: 'jain-food',
    title: 'Pure Satvik Jain Food',
    marathiTitle: 'शुद्ध जैन आहार',
    description: 'Delicious food prepared strictly without onion, garlic, or root vegetables, maintaining traditional rules and premium taste.',
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80&q=60',
    tag: 'Pure Satvik'
  }
];

export const MENU_ITEMS: MenuItem[] = [
  // STARTERS
  {
    id: 's1',
    name: 'Malhar Special Masala Papad',
    marathiName: 'मल्हार स्पेशल मसाला पापड',
    price: 60,
    rating: 4.8,
    category: 'starters',
    description: 'Crispy roasted papad topped with spicy chopped tomatoes, onions, fresh coriander, and Khandeshi chatpata masala.',
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=600&q=80',
    isPopular: true
  },
  {
    id: 's2',
    name: 'Veg Hara Bhara Kabab',
    marathiName: 'व्हेज हरा भरा कबाब',
    price: 180,
    rating: 4.5,
    category: 'starters',
    description: 'Delicately fried patties made of spinach, green peas, mashed potatoes, and blended dry spices, crispy on the outside.',
    image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=600&q=80',
    isJainFriendly: true
  },
  {
    id: 's3',
    name: 'Paneer Tikka Dry',
    marathiName: 'पनीर टिक्का ड्राय',
    price: 240,
    rating: 4.7,
    category: 'starters',
    description: 'Chunks of cottage cheese marinated in spiced yogurt and grilled in a traditional clay oven with capsicum and onions.',
    image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=600&q=80'
  },

  // KHANDESHI
  {
    id: 'k1',
    name: 'Khandeshi Shev Bhaji (Special)',
    marathiName: 'खानदेशी शेव भाजी (स्पेशल)',
    price: 160,
    rating: 4.9,
    category: 'khandeshi',
    description: 'Spicy, flavorful red curry made with black masala, topped with premium crispy chickpea flour shev. Served piping hot.',
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=600&q=80',
    isPopular: true,
    isSpicy: true
  },
  {
    id: 'k2',
    name: 'Khandeshi Vangyache Bharit',
    marathiName: 'खानदेशी वांग्याचे भरीत',
    price: 180,
    rating: 4.8,
    category: 'khandeshi',
    description: 'Fire-roasted eggplants mashed and slow-cooked with fresh spring onions, ginger, garlic, green chilies, and peanuts.',
    image: 'https://images.unsplash.com/photo-1585938338392-50a59970d8ee?auto=format&fit=crop&w=600&q=80',
    isPopular: true
  },
  {
    id: 'k3',
    name: 'Khandeshi Khichadi Kadhi',
    marathiName: 'खानदेशी खिचडी कढी',
    price: 150,
    rating: 4.7,
    category: 'khandeshi',
    description: 'Fragrant local rice cooked with split yellow moong dal and local spices, served with sweetened spicy buttermilk kadhi and pure ghee.',
    image: 'https://images.unsplash.com/photo-1585938338392-50a59970d8ee?auto=format&fit=crop&w=600&q=80',
    isJainFriendly: true
  },

  // PANEER
  {
    id: 'p1',
    name: 'Paneer Butter Masala',
    marathiName: 'पनीर बटर मसाला',
    price: 220,
    rating: 4.9,
    category: 'paneer',
    description: 'Mouth-melting cottage cheese cubes cooked in a sweet, rich tomato and cashew creamy gravy, finished with fresh butter.',
    image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=600&q=80',
    isPopular: true,
    isJainFriendly: true
  },
  {
    id: 'p2',
    name: 'Paneer Kadai',
    marathiName: 'कढई पनीर',
    price: 230,
    rating: 4.6,
    category: 'paneer',
    description: 'Fresh cottage cheese stir-fried with onions, bell peppers, tomatoes, and freshly ground kadai spices in a thick gravy.',
    image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=600&q=80',
    isSpicy: true
  },

  // MAIN COURSE
  {
    id: 'm1',
    name: 'Veg Kolhapuri',
    marathiName: 'व्हेज कोल्हापुरी',
    price: 190,
    rating: 4.8,
    category: 'main-course',
    description: 'An assortment of fresh handpicked farm vegetables cooked in a spicy, fiery gravy with dried red chilies and dry coconut.',
    image: 'https://images.unsplash.com/photo-1585938338392-50a59970d8ee?auto=format&fit=crop&w=600&q=80',
    isSpicy: true
  },
  {
    id: 'm2',
    name: 'Kaju Curry',
    marathiName: 'काजू करी',
    price: 240,
    rating: 4.7,
    category: 'main-course',
    description: 'Roasted cashew nuts simmered in a rich onion, tomato, and cashew nut gravy with traditional Indian spices.',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'm3',
    name: 'Dal Tadka Double',
    marathiName: 'दाल तडका डबल',
    price: 140,
    rating: 4.8,
    category: 'main-course',
    description: 'Yellow lentils cooked to perfection, tempered with red chilies, garlic, mustard seeds, and double dollop of pure ghee.',
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=600&q=80',
    isJainFriendly: true
  },

  // SPECIAL THALI
  {
    id: 't1',
    name: 'Maharashtrian Royal Feast Thali',
    marathiName: 'शाही महाराष्ट्रीयन थाळी',
    price: 280,
    rating: 4.9,
    category: 'main-course',
    description: 'Unlimited royal thali with 3 subzis, Puran Poli or Bhakri, Khichadi, Varadh Bhat, Solkadhi, Dal, Papad, and sweet Shrikhand.',
    image: 'https://images.unsplash.com/photo-1585938338392-50a59970d8ee?auto=format&fit=crop&w=600&q=80',
    isPopular: true
  },

  // CHINESE
  {
    id: 'c1',
    name: 'Veg Hakka Noodles',
    marathiName: 'व्हेज हक्का नूडल्स',
    price: 170,
    rating: 4.4,
    category: 'chinese',
    description: 'Perfectly boiled noodles tossed in a sizzling wok with julienne vegetables, soy sauce, white pepper, and vinegar.',
    image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'c2',
    name: 'Paneer Chilli Dry/Gravy',
    marathiName: 'पनीर चिल्ली',
    price: 210,
    rating: 4.6,
    category: 'chinese',
    description: 'Batter fried paneer cubes tossed with fresh bell peppers, onions, ginger, garlic, and fiery green chilies in spicy soy sauce.',
    image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=600&q=80',
    isSpicy: true
  },

  // SOUTH INDIAN
  {
    id: 'si1',
    name: 'Mysore Masala Dosa',
    marathiName: 'म्हैसूर मसाला डोसा',
    price: 140,
    rating: 4.7,
    category: 'south-indian',
    description: 'Crispy rice crepe smeared with a fiery red garlic chutney, stuffed with seasoned potato bhaji, served with sambar and coconut chutney.',
    image: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=600&q=80',
    isSpicy: true
  },
  {
    id: 'si2',
    name: 'Rava Onion Masala Dosa',
    marathiName: 'रवा कांदा मसाला डोसा',
    price: 150,
    rating: 4.6,
    category: 'south-indian',
    description: 'Ultra-crispy semolina crepe loaded with chopped onions and cumin seeds, served with delicious potato mash and rich lentil sambar.',
    image: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=600&q=80'
  },

  // JAIN FOOD
  {
    id: 'j1',
    name: 'Jain Paneer Makhanwala',
    marathiName: 'जैन पनीर माखनवाला',
    price: 230,
    rating: 4.8,
    category: 'jain',
    description: 'Juicy cottage cheese cubes prepared strictly in tomato and cream base, without any onion, garlic, or root vegetables.',
    image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=600&q=80',
    isJainFriendly: true
  },
  {
    id: 'j2',
    name: 'Jain Shev Bhaji',
    marathiName: 'जैन शेव भाजी',
    price: 160,
    rating: 4.7,
    category: 'jain',
    description: 'Firey, spiced curry made without garlic or onions, topped with premium crispy shev, custom blended for Jain hospitality.',
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=600&q=80',
    isJainFriendly: true,
    isSpicy: true
  },

  // RICE
  {
    id: 'r1',
    name: 'Jeera Rice Half/Full',
    marathiName: 'जीरा राईस',
    price: 120,
    rating: 4.5,
    category: 'rice',
    description: 'Aromatic premium long-grain Basmati rice tempered with golden roasted cumin seeds and fresh ghee.',
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=600&q=80',
    isJainFriendly: true
  },
  {
    id: 'r2',
    name: 'Veg Dum Biryani with Raita',
    marathiName: 'व्हेज दम बिर्याणी',
    price: 220,
    rating: 4.8,
    category: 'rice',
    description: 'Fragrant Basmati rice layered with garden vegetables, saffron, caramelized onions, and direct coal-fire dum. Served with spiced yogurt raita.',
    image: 'https://images.unsplash.com/photo-1585938338392-50a59970d8ee?auto=format&fit=crop&w=600&q=80'
  },

  // BREADS
  {
    id: 'b1',
    name: 'Butter Naan',
    marathiName: 'बटर नान',
    price: 45,
    rating: 4.8,
    category: 'breads',
    description: 'Leavened clay-oven baked white flour flatbread, slathered generously with premium quality yellow butter.',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'b2',
    name: 'Tandoori Butter Roti',
    marathiName: 'तंदुरी बटर रोटी',
    price: 25,
    rating: 4.6,
    category: 'breads',
    description: 'Whole wheat flatbread cooked inside a blazing clay tandoor, brushed with fresh creamy butter.',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'b3',
    name: 'Traditional Kalna Bhakri',
    marathiName: 'पारंपारिक कळण्याची भाकरी',
    price: 35,
    rating: 4.9,
    category: 'breads',
    description: 'Rustic, thick flatbread made of black gram (udid) and jowar, roasted on low flame. The soul of Khandeshi dinner.',
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=600&q=80',
    isPopular: true
  },

  // DESSERTS
  {
    id: 'd1',
    name: 'Saffron Shrikhand',
    marathiName: 'केशर श्रीखंड',
    price: 80,
    rating: 4.9,
    category: 'desserts',
    description: 'Creamy, sweet strained yogurt flavored with premium strands of Kashmiri saffron, crushed green cardamoms, and slivered pistachios.',
    image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=600&q=80',
    isPopular: true,
    isJainFriendly: true
  },
  {
    id: 'd2',
    name: 'Hot Gulab Jamun (2 Pcs)',
    marathiName: 'गरम गुलाब जामुन',
    price: 60,
    rating: 4.8,
    category: 'desserts',
    description: 'Soft, golden-fried milk-solid dumplings dipped in warm, cardamom-scented heavy sugar syrup.',
    image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=600&q=80',
    isJainFriendly: true
  },

  // BEVERAGES
  {
    id: 'bev1',
    name: 'Spiced Solkadhi',
    marathiName: 'मसालेदार सोलकढी',
    price: 50,
    rating: 4.8,
    category: 'beverages',
    description: 'Refreshing digestive pink drink prepared with natural kokum fruit extract, thick coconut milk, fresh garlic, and green chilies.',
    image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=600&q=80',
    isPopular: true
  },
  {
    id: 'bev2',
    name: 'Khandeshi Masala Taak (Buttermilk)',
    marathiName: 'खानदेशी मसाला ताक',
    price: 35,
    rating: 4.7,
    category: 'beverages',
    description: 'Cooling churned yogurt beverage flavored with roasted cumin powder, rock salt, ginger, and fresh hand-plucked coriander.',
    image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=600&q=80',
    isJainFriendly: true
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g1',
    title: 'Maharashtrian Royal Thali Experience',
    category: 'food',
    image: 'https://images.unsplash.com/photo-1585938338392-50a59970d8ee?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'g2',
    title: 'Cozy Dark Wooden Seating & Pillars',
    category: 'interior',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'g3',
    title: 'Happy Family Dinner Gathering',
    category: 'family-dining',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'g4',
    title: 'Pure Ghee Dal Tadka Sizzle',
    category: 'food',
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'g5',
    title: 'Warm Decorative Lanterns & Brass Artifacts',
    category: 'interior',
    image: 'https://images.unsplash.com/photo-1541123437800-1bb1317badc2?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'g6',
    title: 'Cottage Cheese Tikka Masterclass',
    category: 'food',
    image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'g7',
    title: 'Festive Table Setup for Celebrations',
    category: 'special-events',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80&q=60'
  },
  {
    id: 'g8',
    title: 'Hygienic Modern Kitchen Operations',
    category: 'kitchen',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80&q=60'
  }
];

export const REVIEWS: Review[] = [
  {
    id: 'r1',
    name: 'Sanjay Patil',
    location: 'Bhusawal Local Guide',
    rating: 5,
    comment: 'The absolute best Shev Bhaji and Kalna Bhakri in Bhusawal! The wooden interiors give a beautiful heritage feeling, almost like dining in an old Wada. Pure vegetarian, hygienic, and very warm hospitality.',
    date: 'July 2026',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80'
  },
  {
    id: 'r2',
    name: 'Priyanka Deshmukh',
    location: 'Pune Food Critic',
    rating: 5,
    comment: 'Visited Hotel Malhar with family. Their Maharashtrian Royal Thali is mind-blowing! Authentic puran poli, flavorful varan bhat, and comforting Solkadhi. The royal wooden ambience makes it feel so premium.',
    date: 'June 2026',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80'
  },
  {
    id: 'r3',
    name: 'Amit Shinde',
    location: 'Mumbai Traveler',
    rating: 5,
    comment: 'If you are passing through Bhusawal, this restaurant is a MUST visit. Authentic Khandeshi Vangyache Bharit is phenomenal. Beautiful theme, very high quality, and friendly staff. Highly recommended!',
    date: 'May 2026',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80'
  },
  {
    id: 'r4',
    name: 'Rahul Jain',
    location: 'Jalgaon Family traveler',
    rating: 5,
    comment: 'The Jain food selection is incredible here! They take special care and prepare it in separate utensils strictly avoiding onion and garlic. Delicious taste, wonderful royal vibe, and very spacious.',
    date: 'April 2026',
    image: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=150&q=80'
  }
];

export const RESTAURANT_STATS = [
  { id: 'stat1', value: 15, suffix: '+', label: 'Years Serving Happiness' },
  { id: 'stat2', value: 250, suffix: 'K+', label: 'Happy Family Dining' },
  { id: 'stat3', value: 120, suffix: '+', label: 'Pure Veg Delicacies' },
  { id: 'stat4', value: 4.8, suffix: ' ★', label: 'Google Rating (5000+)' }
];

export const WHY_CHOOSE_US_CARDS = [
  {
    id: 'w1',
    title: 'Pure Vegetarian Legacy',
    description: '100% vegetarian kitchen with strict standards for purity, hygiene, and satvik prep.',
    icon: 'ShieldCheck'
  },
  {
    id: 'w2',
    title: 'Authentic Khandeshi Taste',
    description: 'Prepared using traditional secret black masala recipes handed down through generations.',
    icon: 'Sparkles'
  },
  {
    id: 'w3',
    title: 'Heritage Royal Ambience',
    description: 'Stunning hand-carved wooden columns, brass decor, and glowing warm vintage lighting.',
    icon: 'Crown'
  },
  {
    id: 'w4',
    title: 'Warm Family Environment',
    description: 'Spacious comfortable seating configurations perfect for big family dinners and celebrations.',
    icon: 'Users'
  },
  {
    id: 'w5',
    title: 'Fast & Hygienic Service',
    description: 'Sizzling hot food delivered to your table with meticulous hygiene and friendly hospitality.',
    icon: 'Zap'
  },
  {
    id: 'w6',
    title: 'Affordable Premium Luxury',
    description: 'An elite heritage dining experience at prices that bring smiles to everyone.',
    icon: 'BadgePercent'
  }
];
