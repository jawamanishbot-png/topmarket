export const categories = [
  { id: 1, name: 'Electronics', icon: '🖥️', color: '#3b82f6' },
  { id: 2, name: 'Fashion', icon: '👗', color: '#ec4899' },
  { id: 3, name: 'Home & Garden', icon: '🏡', color: '#10b981' },
  { id: 4, name: 'Sports', icon: '⚽', color: '#f97316' },
  { id: 5, name: 'Books', icon: '📚', color: '#8b5cf6' },
  { id: 6, name: 'Toys & Games', icon: '🎮', color: '#ef4444' },
];

export const featuredProducts = [
  {
    id: 1,
    name: 'Wireless Noise-Cancelling Headphones',
    price: 249.99,
    originalPrice: 349.99,
    rating: 4.8,
    reviews: 1243,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop',
    badge: 'Best Seller',
  },
  {
    id: 2,
    name: 'Premium Leather Backpack',
    price: 89.99,
    originalPrice: null,
    rating: 4.5,
    reviews: 876,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop',
    badge: null,
  },
  {
    id: 3,
    name: 'Smart Fitness Watch Pro',
    price: 199.99,
    originalPrice: 279.99,
    rating: 4.7,
    reviews: 2104,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop',
    badge: 'Sale',
  },
  {
    id: 4,
    name: 'Minimalist Desk Lamp',
    price: 59.99,
    originalPrice: null,
    rating: 4.3,
    reviews: 432,
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057ab6fe?w=400&h=400&fit=crop',
    badge: 'New',
  },
  {
    id: 5,
    name: 'Organic Cotton T-Shirt',
    price: 34.99,
    originalPrice: 44.99,
    rating: 4.6,
    reviews: 567,
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop',
    badge: null,
  },
  {
    id: 6,
    name: 'Portable Bluetooth Speaker',
    price: 79.99,
    originalPrice: null,
    rating: 4.4,
    reviews: 998,
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=400&fit=crop',
    badge: 'Popular',
  },
];

export const testimonials = [
  {
    id: 1,
    name: 'Sarah Chen',
    avatar: 'https://i.pravatar.cc/80?img=1',
    rating: 5,
    quote: 'TopMarket has completely changed how I shop online. The quality is unmatched and delivery is always on time!',
  },
  {
    id: 2,
    name: 'Marcus Johnson',
    avatar: 'https://i.pravatar.cc/80?img=3',
    rating: 5,
    quote: 'Best prices I\'ve found anywhere. Their customer service is incredible — they actually care about their customers.',
  },
  {
    id: 3,
    name: 'Emily Rodriguez',
    avatar: 'https://i.pravatar.cc/80?img=5',
    rating: 4,
    quote: 'I love the variety of products available. From electronics to fashion, TopMarket has everything I need.',
  },
];

export const navLinks = [
  { label: 'Home', href: '#' },
  { label: 'Shop', href: '#categories' },
  { label: 'Deals', href: '#promo' },
  { label: 'About', href: '#testimonials' },
];

export const footerLinks = {
  shop: [
    { label: 'All Products', href: '#' },
    { label: 'New Arrivals', href: '#' },
    { label: 'Best Sellers', href: '#' },
    { label: 'Sale', href: '#' },
  ],
  support: [
    { label: 'Help Center', href: '#' },
    { label: 'Shipping Info', href: '#' },
    { label: 'Returns', href: '#' },
    { label: 'Contact Us', href: '#' },
  ],
  company: [
    { label: 'About Us', href: '#' },
    { label: 'Careers', href: '#' },
    { label: 'Blog', href: '#' },
    { label: 'Press', href: '#' },
  ],
};