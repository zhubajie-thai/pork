
import { Product } from '../types';

export const CATEGORIES = [
  'All', 
  'Prime Loins', 
  'Heritage Hams', 
  'Belly & Ribs', 
  'Shoulders & Necks', 
  'Artisanal Offal', 
  'Butcher\'s Specials'
];

export const MOCK_PRODUCTS: Product[] = [
  {
    id: 'p1',
    slug: 'pork-neck-skin-on',
    name: 'Pork Neck (Skin-on)',
    description: 'Fresh heritage pork neck with skin attached. Perfect for roasting or slicing for premium stir-fry.',
    price: 76.00,
    images: ['https://images.unsplash.com/photo-1603048588665-791ca8aea617?auto=format&fit=crop&q=80&w=800'],
    category: 'Shoulders & Necks',
    variants: [{ size: '1kg', color: 'Fresh', stock: 50 }]
  },
  {
    id: 'p2',
    slug: 'premium-jowl-grilled-cut',
    name: 'Premium Jowl (Grilled Cut)',
    description: 'The highly prized cheek/jowl meat, marbled to perfection. Ideal for Kor Moo Yang.',
    price: 150.00,
    images: ['https://images.unsplash.com/photo-1544022613-e87ca75a784a?auto=format&fit=crop&q=80&w=800'],
    category: 'Shoulders & Necks',
    featured: true,
    variants: [{ size: '500g', color: 'Prime', stock: 20 }]
  },
  {
    id: 'p3',
    slug: 'double-layer-belly',
    name: 'Double Layer Belly',
    description: 'A specialized cut featuring two distinct layers of fat and lean. Exceptional for braising.',
    price: 94.00,
    images: ['https://images.unsplash.com/photo-1588168333986-5078d3ae3976?auto=format&fit=crop&q=80&w=800'],
    category: 'Belly & Ribs',
    variants: [{ size: '1kg', color: 'Standard', stock: 30 }]
  },
  {
    id: 'p4',
    slug: 'heritage-pork-belly',
    name: 'Heritage Pork Belly (Three-Layer)',
    description: 'Classic three-layer pork belly. The gold standard for crispy pork or slow-roasted slabs.',
    price: 138.00,
    images: ['https://images.unsplash.com/photo-1551028150-64b9f398f678?auto=format&fit=crop&q=80&w=800'],
    category: 'Belly & Ribs',
    featured: true,
    variants: [{ size: '1kg', color: 'Select', stock: 40 }]
  },
  {
    id: 'p5',
    slug: 'prime-long-loin',
    name: 'Prime Long Loin',
    description: 'The whole long loin, lean and consistent. Excellent for roasts or high-end pork chops.',
    price: 114.00,
    images: ['https://images.unsplash.com/photo-1602491673980-73aa38de027a?auto=format&fit=crop&q=80&w=800'],
    category: 'Prime Loins',
    variants: [{ size: '1kg', color: 'Lean', stock: 15 }]
  },
  {
    id: 'p6',
    slug: 'master-cut-loin',
    name: 'Master-Cut Loin (San-Tat)',
    description: 'Expertly trimmed loin sections, ready for steaks or pan-searing.',
    price: 108.00,
    images: ['https://images.unsplash.com/photo-1432139555190-58524dae6a55?auto=format&fit=crop&q=80&w=800'],
    category: 'Prime Loins',
    variants: [{ size: '1kg', color: 'Trimmed', stock: 20 }]
  },
  {
    id: 'p7',
    slug: 'center-cut-tenderloin',
    name: 'Center-Cut Tenderloin',
    description: 'The finest, most tender part of the animal. Meltingly soft and fat-free.',
    price: 114.00,
    images: ['https://images.unsplash.com/photo-1602477660721-3949987818e3?auto=format&fit=crop&q=80&w=800'],
    category: 'Prime Loins',
    featured: true,
    variants: [{ size: '1kg', color: 'Fresh', stock: 10 }]
  },
  {
    id: 'p8',
    slug: 'heritage-ham-hip',
    name: 'Heritage Ham Hip',
    description: 'Versatile leg meat, lean and flavorful. Great for stir-fries, stews, or curing.',
    price: 104.00,
    images: ['https://images.unsplash.com/photo-1593030235936-258074d2890c?auto=format&fit=crop&q=80&w=800'],
    category: 'Heritage Hams',
    variants: [{ size: '1kg', color: 'Fresh', stock: 60 }]
  },
  {
    id: 'p9',
    slug: 'thick-stock-bone',
    name: 'Thick Stock Bone (Gaew-Na)',
    description: 'Deeply flavorful bones for premium broth and stock development.',
    price: 126.00,
    images: ['https://images.unsplash.com/photo-1616070829624-88405a403491?auto=format&fit=crop&q=80&w=800'],
    category: 'Artisanal Offal',
    variants: [{ size: '1kg', color: 'Natural', stock: 25 }]
  },
  {
    id: 'p10',
    slug: 'soft-baby-ribs',
    name: 'Soft Baby Ribs',
    description: 'Succulent baby ribs with tender cartilage. Perfect for sweet and sour ribs.',
    price: 140.00,
    images: ['https://images.unsplash.com/photo-1544022613-e87ca75a784a?auto=format&fit=crop&q=80&w=800'],
    category: 'Belly & Ribs',
    variants: [{ size: '1kg', color: 'Fresh', stock: 15 }]
  },
  {
    id: 'p11',
    slug: 'center-spareribs',
    name: 'Center Spareribs',
    description: 'Traditional center-cut spareribs. Meaty and ideal for slow BBQ smoking.',
    price: 90.00,
    images: ['https://images.unsplash.com/photo-1529692236671-f1f6e946a8b5?auto=format&fit=crop&q=80&w=800'],
    category: 'Belly & Ribs',
    variants: [{ size: '1kg', color: 'Natural', stock: 35 }]
  },
  {
    id: 'p12',
    slug: 'hard-ribs',
    name: 'Artisanal Hard Ribs',
    description: 'Large, meaty ribs for substantial dishes and deep-flavored soups.',
    price: 72.00,
    images: ['https://images.unsplash.com/photo-1602491673980-73aa38de027a?auto=format&fit=crop&q=80&w=800'],
    category: 'Belly & Ribs',
    variants: [{ size: '1kg', color: 'Natural', stock: 40 }]
  },
  {
    id: 'p13',
    slug: 'loin-backbone-leng',
    name: 'Loin Backbone (Leng)',
    description: 'The essential ingredient for Leng Saap. Rich in marrow and flavor.',
    price: 30.00,
    images: ['https://images.unsplash.com/photo-1616070829624-88405a403491?auto=format&fit=crop&q=80&w=800'],
    category: 'Prime Loins',
    variants: [{ size: '1kg', color: 'Fresh', stock: 100 }]
  },
  {
    id: 'p14',
    slug: 'small-intestine',
    name: 'Small Intestine',
    description: 'Cleaned and prepped small intestines for traditional recipes.',
    price: 110.00,
    images: ['https://images.unsplash.com/photo-1628268909376-e8c44bb3153f?auto=format&fit=crop&q=80&w=800'],
    category: 'Artisanal Offal',
    variants: [{ size: '1kg', color: 'Cleaned', stock: 15 }]
  },
  {
    id: 'p15',
    slug: 'boiled-large-intestine',
    name: 'Boiled Large Intestine',
    description: 'Pre-boiled for convenience. Ready for stir-fry or stewing.',
    price: 20.00,
    images: ['https://images.unsplash.com/photo-1628268909376-e8c44bb3153f?auto=format&fit=crop&q=80&w=800'],
    category: 'Artisanal Offal',
    variants: [{ size: '1kg', color: 'Pre-cooked', stock: 20 }]
  },
  {
    id: 'p16',
    slug: 'seared-pork-tail',
    name: 'Seared Pork Tail',
    description: 'Traditionally seared for enhanced aroma and texture. Rich in collagen.',
    price: 38.00,
    images: ['https://images.unsplash.com/photo-1602477660721-3949987818e3?auto=format&fit=crop&q=80&w=800'],
    category: 'Belly & Ribs',
    variants: [{ size: '1kg', color: 'Seared', stock: 10 }]
  },
  {
    id: 'p17',
    slug: 'deboned-leg-cut',
    name: 'Deboned Leg Cut',
    description: 'Masterfully deboned leg meat. Lean and ready for the pot.',
    price: 80.00,
    images: ['https://images.unsplash.com/photo-1593030235936-258074d2890c?auto=format&fit=crop&q=80&w=800'],
    category: 'Heritage Hams',
    variants: [{ size: '1kg', color: 'Lean', stock: 30 }]
  },
  {
    id: 'p18',
    slug: 'pork-knuckle-kaki',
    name: 'Pork Knuckle (Kaki)',
    description: 'The foundation of Khao Kha Moo. Exceptionally rich in natural gelatin.',
    price: 30.00,
    images: ['https://images.unsplash.com/photo-1551028150-64b9f398f678?auto=format&fit=crop&q=80&w=800'],
    category: 'Heritage Hams',
    variants: [{ size: '1kg', color: 'Natural', stock: 50 }]
  },
  {
    id: 'p19',
    slug: 'rear-leg-whole',
    name: 'Rear Leg (Whole Cut)',
    description: 'Complete rear leg cut, suitable for artisanal ham curing.',
    price: 70.00,
    images: ['https://images.unsplash.com/photo-1593030235936-258074d2890c?auto=format&fit=crop&q=80&w=800'],
    category: 'Heritage Hams',
    variants: [{ size: '1kg', color: 'Fresh', stock: 20 }]
  },
  {
    id: 'p20',
    slug: 'fresh-heritage-liver',
    name: 'Fresh Heritage Liver',
    description: 'Iron-rich and velvety texture. Sourced from organic heritage stock.',
    price: 70.00,
    images: ['https://images.unsplash.com/photo-1628268909376-e8c44bb3153f?auto=format&fit=crop&q=80&w=800'],
    category: 'Artisanal Offal',
    variants: [{ size: '1kg', color: 'Fresh', stock: 15 }]
  },
  {
    id: 'p21',
    slug: 'boiled-offal-mix',
    name: 'Boiled Offal Mix',
    description: 'A curated selection of boiled intestines, lung, and heart.',
    price: 25.00,
    images: ['https://images.unsplash.com/photo-1628268909376-e8c44bb3153f?auto=format&fit=crop&q=80&w=800'],
    category: 'Artisanal Offal',
    variants: [{ size: '1kg', color: 'Pre-cooked', stock: 20 }]
  },
  {
    id: 'p22',
    slug: 'short-rib-tips',
    name: 'Short Rib Tips (Cap-San)',
    description: 'Bite-sized rib tips, extremely popular for deep-frying or stir-fry.',
    price: 56.00,
    images: ['https://images.unsplash.com/photo-1529692236671-f1f6e946a8b5?auto=format&fit=crop&q=80&w=800'],
    category: 'Belly & Ribs',
    variants: [{ size: '1kg', color: 'Natural', stock: 45 }]
  },
  {
    id: 'p23',
    slug: 'large-stock-bone-katang',
    name: 'Stock Bone (Katang)',
    description: 'Heavy duty leg bones for long-simmered bone broth.',
    price: 10.00,
    images: ['https://images.unsplash.com/photo-1616070829624-88405a403491?auto=format&fit=crop&q=80&w=800'],
    category: 'Artisanal Offal',
    variants: [{ size: '1kg', color: 'Natural', stock: 200 }]
  },
  {
    id: 'p24',
    slug: 'chopped-pork-fat',
    name: 'Chopped Pork Fat',
    description: 'Pure back fat chopped for sausage making or rendering into lard.',
    price: 56.00,
    images: ['https://images.unsplash.com/photo-1623334149363-f09c00b0d39e?auto=format&fit=crop&q=80&w=800'],
    category: 'Butcher\'s Specials',
    variants: [{ size: '1kg', color: 'Pure', stock: 50 }]
  },
  {
    id: 'p25',
    slug: 'trotters-taki',
    name: 'Trotters (Taki)',
    description: 'Cleaned and prepared pork feet, high in gelatin.',
    price: 30.00,
    images: ['https://images.unsplash.com/photo-1551028150-64b9f398f678?auto=format&fit=crop&q=80&w=800'],
    category: 'Heritage Hams',
    variants: [{ size: '1kg', color: 'Natural', stock: 40 }]
  },
  {
    id: 'p26',
    slug: 'premium-ground-pork-lean',
    name: 'Grinder Type One',
    description: 'Quality lean pork mix, ground fresh daily. Ideal for precision mixes.',
    price: 90.00,
    images: ['https://images.unsplash.com/photo-1516467508483-a7212febe31a?auto=format&fit=crop&q=80&w=800'],
    category: 'Butcher\'s Specials',
    variants: [{ size: '1kg', color: 'Fresh', stock: 80 }]
  },
  {
    id: 'p27',
    slug: 'ground-pork-standard',
    name: 'Grinder Type Two ',
    description: 'Everyday standard mix. Balanced fat ratio for superior flavor.',
    price: 80.00,
    images: ['https://images.unsplash.com/photo-1516467508483-a7212febe31a?auto=format&fit=crop&q=80&w=800'],
    category: 'Butcher\'s Specials',
    variants: [{ size: '1kg', color: 'Fresh', stock: 100 }]
  },
  {
    id: 'p28',
    slug: 'ground-pork-value',
    name: 'Grinder Type Three ',
    description: 'Economic mix for volume cooking. High fat content for juicy results.',
    price: 70.00,
    images: ['https://images.unsplash.com/photo-1516467508483-a7212febe31a?auto=format&fit=crop&q=80&w=800'],
    category: 'Butcher\'s Specials',
    variants: [{ size: '1kg', color: 'Fresh', stock: 120 }]
  },
  {
    id: 'p29',
    slug: 'ground-pork-mixed',
    name: 'Grinder Type Four',
    description: 'Butcher\'s signature mix of heritage cuts, perfect for meatballs.',
    price: 60.00,
    images: ['https://images.unsplash.com/photo-1516467508483-a7212febe31a?auto=format&fit=crop&q=80&w=800'],
    category: 'Butcher\'s Specials',
    variants: [{ size: '1kg', color: 'Fresh', stock: 150 }]
  },
  {
    id: 'p30',
    slug: 'sous-vide-prep-slices',
    name: 'Sous-vide Prep Slices',
    description: 'Thinly sliced pork, uniform and ready for precision cooking or quick stir-fry.',
    price: 90.00,
    images: ['https://images.unsplash.com/photo-1432139555190-58524dae6a55?auto=format&fit=crop&q=80&w=800'],
    category: 'Butcher\'s Specials',
    variants: [{ size: '500g', color: 'Sliced', stock: 30 }]
  }
];
