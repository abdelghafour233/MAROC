import { Category, Product } from './types';

export const CATEGORIES: Category[] = [
  { id: 'glasses', name: 'نظارات', image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=500&q=80' },
  { id: 'watches', name: 'ساعات', image: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=500&q=80' },
  { id: 'car_accessories', name: 'إكسسوارات السيارة', image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=500&q=80' },
  { id: 'misc', name: 'منتجات متنوعة', image: 'https://images.unsplash.com/photo-1512314889357-e157c22f938d?auto=format&fit=crop&w=500&q=80' },
];

export const PRODUCTS: Product[] = [
  // Glasses
  {
    id: 'g1',
    name: 'نظارة شمسية كلاسيك',
    price: 199,
    oldPrice: 299,
    category: 'glasses',
    image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&q=80',
    description: 'نظارة شمسية بتصميم كلاسيكي أنيق، حماية UV400، إطار متين وخفيف الوزن.'
  },
  {
    id: 'g2',
    name: 'نظارة أفياتور ذهبية',
    price: 249,
    oldPrice: 350,
    category: 'glasses',
    image: 'https://images.unsplash.com/photo-1577803645773-f96470509666?auto=format&fit=crop&w=800&q=80',
    description: 'نظارة بتصميم الطيار الشهير، إطار ذهبي وعدسات عالية الوضوح.'
  },
  // Watches
  {
    id: 'w1',
    name: 'ساعة رجالية فخمة',
    price: 399,
    oldPrice: 599,
    category: 'watches',
    image: 'https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&w=800&q=80',
    description: 'ساعة يد رجالية بتصميم عصري، مقاومة للماء، سوار جلدي فاخر.'
  },
  {
    id: 'w2',
    name: 'ساعة رياضية ذكية',
    price: 299,
    category: 'watches',
    image: 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?auto=format&fit=crop&w=800&q=80',
    description: 'تتبع خطواتك ونبضات قلبك مع هذه الساعة الذكية المتطورة.'
  },
  // Car Accessories
  {
    id: 'c1',
    name: 'حامل هاتف للسيارة',
    price: 89,
    oldPrice: 120,
    category: 'car_accessories',
    image: 'https://images.unsplash.com/photo-1517502166878-35c93c0082f9?auto=format&fit=crop&w=800&q=80', // Generic tech background
    description: 'حامل مغناطيسي قوي يثبت هاتفك بأمان أثناء القيادة.'
  },
  {
    id: 'c2',
    name: 'مكنسة سيارة محمولة',
    price: 159,
    category: 'car_accessories',
    image: 'https://images.unsplash.com/photo-1601339820542-4f32997b7d7f?auto=format&fit=crop&w=800&q=80',
    description: 'حافظ على نظافة سيارتك مع هذه المكنسة القوية والمحمولة.'
  },
  // Misc
  {
    id: 'm1',
    name: 'محفظة جلدية',
    price: 120,
    category: 'misc',
    image: 'https://images.unsplash.com/photo-1627123424574-18bd75f3194c?auto=format&fit=crop&w=800&q=80',
    description: 'محفظة صغيرة الحجم وعملية، تتسع لجميع بطاقاتك ونقودك.'
  },
  {
    id: 'm2',
    name: 'حقيبة ظهر عصرية',
    price: 220,
    oldPrice: 300,
    category: 'misc',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80',
    description: 'حقيبة ظهر مريحة ومناسبة للاستخدام اليومي أو السفر.'
  }
];