import { TrendingUp, ShoppingBag, Star, DollarSign, Users } from 'lucide-react';

export const mockDashboardData = {
  stats: [
    { 
      label: 'Total Products Tracked', 
      value: '50,234', 
      change: 12.5,
      icon: ShoppingBag,
      bgColor: 'bg-blue-500'
    },
    { 
      label: 'Avg. Savings per User', 
      value: '₹2,847', 
      change: 8.2,
      icon: DollarSign,
      bgColor: 'bg-green-500'
    },
    { 
      label: 'User Satisfaction', 
      value: '94.8%', 
      change: 3.1,
      icon: Star,
      bgColor: 'bg-yellow-500'
    },
    { 
      label: 'Active Users', 
      value: '12,459', 
      change: 15.3,
      icon: Users,
      bgColor: 'bg-purple-500'
    }
  ],

  priceComparison: [
    { date: 'Jan 1', amazon: 25000, flipkart: 24500, myntra: 26000 },
    { date: 'Jan 2', amazon: 24800, flipkart: 24200, myntra: 25800 },
    { date: 'Jan 3', amazon: 24500, flipkart: 24000, myntra: 25500 },
    { date: 'Jan 4', amazon: 24200, flipkart: 23800, myntra: 25200 },
    { date: 'Jan 5', amazon: 23900, flipkart: 23500, myntra: 24900 },
    { date: 'Jan 6', amazon: 23600, flipkart: 23200, myntra: 24600 },
    { date: 'Jan 7', amazon: 23300, flipkart: 22900, myntra: 24300 }
  ],

  platformPerformance: [
    { platform: 'Amazon', rating: 4.5, marketShare: 35 },
    { platform: 'Flipkart', rating: 4.2, marketShare: 28 },
    { platform: 'Myntra', rating: 4.0, marketShare: 15 },
    { platform: 'Meesho', rating: 3.8, marketShare: 12 },
    { platform: 'Ajio', rating: 3.9, marketShare: 10 }
  ],

  trendingProducts: [
    { name: 'OnePlus 11 5G', category: 'Smartphones', price: 56999, rating: 4.6 },
    { name: 'Nike Air Max 270', category: 'Footwear', price: 8495, rating: 4.3 },
    { name: 'Sony WH-1000XM4', category: 'Electronics', price: 29990, rating: 4.7 },
    { name: 'MacBook Air M2', category: 'Laptops', price: 114900, rating: 4.8 },
    { name: 'Samsung Galaxy Watch', category: 'Wearables', price: 28999, rating: 4.2 }
  ]
};

export const mockProducts = [
  {
    id: '1',
    name: 'OnePlus 11 5G (Titan Black, 128GB)',
    brand: 'OnePlus',
    category: 'Electronics',
    price: 56999,
    originalPrice: 61999,
    discount: 8,
    rating: 4.6,
    reviewCount: 1247,
    platform: 'Amazon',
    image: 'https://images.pexels.com/photos/404280/pexels-photo-404280.jpeg',
    link: 'https://amazon.in',
    availability: true
  },
  {
    id: '2',
    name: 'Samsung Galaxy S23 Ultra (Green, 256GB)',
    brand: 'Samsung',
    category: 'Electronics',
    price: 89999,
    originalPrice: 94999,
    discount: 5,
    rating: 4.7,
    reviewCount: 892,
    platform: 'Flipkart',
    image: 'https://images.pexels.com/photos/788946/pexels-photo-788946.jpeg',
    link: 'https://flipkart.com',
    availability: true
  },
  {
    id: '3',
    name: 'Nike Air Max 270 React Running Shoes',
    brand: 'Nike',
    category: 'Fashion',
    price: 8495,
    originalPrice: 12995,
    discount: 35,
    rating: 4.3,
    reviewCount: 567,
    platform: 'Myntra',
    image: 'https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg',
    link: 'https://myntra.com',
    availability: true
  },
  {
    id: '4',
    name: 'Apple iPhone 14 Pro (Deep Purple, 128GB)',
    brand: 'Apple',
    category: 'Electronics',
    price: 99900,
    originalPrice: 129900,
    discount: 23,
    rating: 4.8,
    reviewCount: 2156,
    platform: 'Amazon',
    image: 'https://images.pexels.com/photos/1275229/pexels-photo-1275229.jpeg',
    link: 'https://amazon.in',
    availability: false
  },
  {
    id: '5',
    name: 'Sony WH-1000XM4 Wireless Headphones',
    brand: 'Sony',
    category: 'Electronics',
    price: 29990,
    originalPrice: 34990,
    discount: 14,
    rating: 4.7,
    reviewCount: 3421,
    platform: 'Flipkart',
    image: 'https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg',
    link: 'https://flipkart.com',
    availability: true
  },
  {
    id: '6',
    name: 'Adidas Ultraboost 22 Running Shoes',
    brand: 'Adidas',
    category: 'Fashion',
    price: 11999,
    originalPrice: 16999,
    discount: 29,
    rating: 4.4,
    reviewCount: 789,
    platform: 'Ajio',
    image: 'https://images.pexels.com/photos/1464625/pexels-photo-1464625.jpeg',
    link: 'https://ajio.com',
    availability: true
  }
];

export const mockRecommendations = [
  {
    id: 'rec-1',
    name: 'OnePlus 11R 5G (Galactic Silver, 128GB)',
    brand: 'OnePlus',
    category: 'Electronics',
    price: 39999,
    rating: 4.5,
    platform: 'Amazon',
    link: 'https://amazon.in',
    recommendationScore: 92,
    reason: 'Perfect match for your budget and OnePlus preference. Excellent performance with flagship features at mid-range price.',
    matchingFeatures: ['OnePlus Brand', 'Under Budget', 'High Rating', 'Latest Model']
  },
  {
    id: 'rec-2',
    name: 'Samsung Galaxy A54 5G (Awesome Blue, 128GB)',
    brand: 'Samsung',
    category: 'Electronics',
    price: 35999,
    rating: 4.3,
    platform: 'Flipkart',
    link: 'https://flipkart.com',
    recommendationScore: 87,
    reason: 'Great alternative with Samsung build quality. Excellent camera performance and display quality within your budget.',
    matchingFeatures: ['Samsung Brand', 'Camera Quality', 'Under Budget', 'Good Reviews']
  },
  {
    id: 'rec-3',
    name: 'Google Pixel 7a (Charcoal, 128GB)',
    brand: 'Google',
    category: 'Electronics',
    price: 43999,
    rating: 4.6,
    platform: 'Flipkart',
    link: 'https://flipkart.com',
    recommendationScore: 89,
    reason: 'Best camera in this price range with pure Android experience. Perfect for photography enthusiasts.',
    matchingFeatures: ['Camera Excellence', 'Pure Android', 'AI Features', 'Premium Build']
  },
  {
    id: 'rec-4',
    name: 'Nike Revolution 6 Running Shoes',
    brand: 'Nike',
    category: 'Fashion',
    price: 4495,
    rating: 4.2,
    platform: 'Myntra',
    link: 'https://myntra.com',
    recommendationScore: 85,
    reason: 'Based on your Nike preference and budget-friendly approach. Great for daily running and casual wear.',
    matchingFeatures: ['Nike Brand', 'Budget Friendly', 'Versatile', 'Comfortable']
  }
];

export const mockTickets = [
  {
    id: 'TKT-2024-001',
    customerName: 'Rahul Sharma',
    productId: 'B08N5WRWNW',
    productName: 'OnePlus 11 5G Smartphone',
    purchaseDate: '2024-01-10',
    issueDescription: 'Phone received with cracked screen. Package seemed tampered during delivery.',
    platform: 'Amazon',
    status: 'resolved' as const,
    priority: 'high' as const,
    createdAt: '2024-01-15T10:30:00Z',
    lastUpdate: '2024-01-16T14:20:00Z',
    resolution: 'Replacement product shipped. New device will be delivered within 2-3 business days. Return pickup scheduled for damaged item.'
  },
  {
    id: 'TKT-2024-002',
    customerName: 'Priya Patel',
    productId: 'B07HGJKL456',
    productName: 'Nike Air Max 270 Women\'s Shoes',
    purchaseDate: '2024-01-12',
    issueDescription: 'Wrong size delivered. Ordered size 7 but received size 5. Need exchange for correct size.',
    platform: 'Myntra',
    status: 'processing' as const,
    priority: 'medium' as const,
    createdAt: '2024-01-14T16:45:00Z',
    lastUpdate: '2024-01-15T11:30:00Z'
  },
  {
    id: 'TKT-2024-003',
    customerName: 'Amit Kumar',
    productId: 'B09MNOP789',
    productName: 'Sony WH-1000XM4 Headphones',
    purchaseDate: '2024-01-08',
    issueDescription: 'Headphones not charging. LED indicator not working. Tried different cables but issue persists.',
    platform: 'Flipkart',
    status: 'pending' as const,
    priority: 'medium' as const,
    createdAt: '2024-01-15T09:15:00Z',
    lastUpdate: '2024-01-15T09:15:00Z'
  },
  {
    id: 'TKT-2024-004',
    customerName: 'Sneha Gupta',
    productId: 'B08QRS123',
    productName: 'Samsung Galaxy Watch 4',
    purchaseDate: '2024-01-05',
    issueDescription: 'Watch stops working after 2 hours of use. Battery drains very quickly. Performance not as expected.',
    platform: 'Amazon',
    status: 'resolved' as const,
    priority: 'high' as const,
    createdAt: '2024-01-12T14:20:00Z',
    lastUpdate: '2024-01-14T16:45:00Z',
    resolution: 'Defective unit confirmed. Full refund processed. Amount will be credited to original payment method within 5-7 business days.'
  },
  {
    id: 'TKT-2024-005',
    customerName: 'Vikash Singh',
    productId: 'B07TUV456',
    productName: 'Adidas Ultraboost 22 Running Shoes',
    purchaseDate: '2024-01-13',
    issueDescription: 'Sole started separating after just 3 days of light use. Quality seems poor for the price paid.',
    platform: 'Ajio',
    status: 'processing' as const,
    priority: 'high' as const,
    createdAt: '2024-01-16T11:00:00Z',
    lastUpdate: '2024-01-16T13:20:00Z'
  }
];