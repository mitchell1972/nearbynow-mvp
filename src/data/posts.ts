export interface Post {
  id: string;
  businessName: string;
  businessLogo: string;
  title: string;
  description: string;
  category: 'food' | 'shopping' | 'services' | 'events' | 'fitness' | 'beauty';
  distance: string;
  expiresIn: number; // minutes
  lat: number;
  lng: number;
  views: number;
  clicks: number;
  image?: string;
}

export interface Business {
  id: string;
  name: string;
  category: string;
  logo: string;
  totalPosts: number;
  totalViews: number;
  totalClicks: number;
  rating: number;
}

export const categoryColors: Record<string, string> = {
  food: 'bg-orange-500',
  shopping: 'bg-blue-500',
  services: 'bg-emerald-500',
  events: 'bg-purple-500',
  fitness: 'bg-red-500',
  beauty: 'bg-pink-500',
};

export const categoryLabels: Record<string, string> = {
  food: '🍕 Food & Drink',
  shopping: '🛍️ Shopping',
  services: '🔧 Services',
  events: '🎉 Events',
  fitness: '💪 Fitness',
  beauty: '💅 Beauty',
};

export const mockPosts: Post[] = [
  { id: '1', businessName: 'Joe\'s Pizza', businessLogo: '🍕', title: '50% Off Large Pizzas!', description: 'Half price on all large pizzas for the next 2 hours. Dine-in or takeaway.', category: 'food', distance: '0.2 mi', expiresIn: 95, lat: 40.7128, lng: -74.006, views: 234, clicks: 67 },
  { id: '2', businessName: 'Urban Threads', businessLogo: '👕', title: 'Flash Sale: All Denim 40% Off', description: 'Spring collection denim at 40% off. Limited stock available.', category: 'shopping', distance: '0.4 mi', expiresIn: 180, lat: 40.7138, lng: -74.008, views: 189, clicks: 43 },
  { id: '3', businessName: 'Zen Yoga Studio', businessLogo: '🧘', title: 'Free Trial Class Today at 5PM', description: 'Join our beginner-friendly yoga class. No equipment needed.', category: 'fitness', distance: '0.3 mi', expiresIn: 240, lat: 40.7148, lng: -74.004, views: 156, clicks: 89 },
  { id: '4', businessName: 'The Coffee House', businessLogo: '☕', title: 'Buy 1 Get 1 Free Lattes', description: 'Double up on your favorite lattes. Valid for the next hour!', category: 'food', distance: '0.1 mi', expiresIn: 45, lat: 40.7118, lng: -74.005, views: 312, clicks: 124 },
  { id: '5', businessName: 'TechFix Pro', businessLogo: '🔧', title: 'Free Phone Screen Check', description: 'Get a free diagnostic on your cracked screen. No appointment needed.', category: 'services', distance: '0.5 mi', expiresIn: 360, lat: 40.7158, lng: -74.009, views: 98, clicks: 34 },
  { id: '6', businessName: 'Glow Beauty Bar', businessLogo: '💅', title: '30% Off All Facials Today', description: 'Treat yourself to a rejuvenating facial at a fraction of the price.', category: 'beauty', distance: '0.6 mi', expiresIn: 300, lat: 40.7168, lng: -74.003, views: 145, clicks: 56 },
  { id: '7', businessName: 'The Vinyl Lounge', businessLogo: '🎵', title: 'Live Jazz Night — Free Entry!', description: 'Enjoy live jazz music from 7PM. First drink is on us!', category: 'events', distance: '0.7 mi', expiresIn: 420, lat: 40.7108, lng: -74.007, views: 267, clicks: 98 },
  { id: '8', businessName: 'Fresh Bites Deli', businessLogo: '🥪', title: 'Lunch Combo: $6.99', description: 'Sandwich + drink + side for only $6.99. Available 11AM-2PM.', category: 'food', distance: '0.3 mi', expiresIn: 120, lat: 40.7135, lng: -74.005, views: 201, clicks: 76 },
  { id: '9', businessName: 'FitZone Gym', businessLogo: '🏋️', title: 'No Signup Fee This Week!', description: 'Join now and pay $0 signup fee. Offer expires Friday.', category: 'fitness', distance: '0.8 mi', expiresIn: 480, lat: 40.7098, lng: -74.01, views: 178, clicks: 45 },
  { id: '10', businessName: 'Bloom Florist', businessLogo: '🌸', title: 'Spring Bouquets from $12', description: 'Fresh spring arrangements starting at just $12. Perfect for any occasion.', category: 'shopping', distance: '0.4 mi', expiresIn: 540, lat: 40.7145, lng: -74.002, views: 134, clicks: 39 },
  { id: '11', businessName: 'Quick Wash Laundry', businessLogo: '🧺', title: 'Free Dry with Any Wash', description: 'Do your laundry today and get free drying. No coupon needed.', category: 'services', distance: '0.5 mi', expiresIn: 600, lat: 40.7155, lng: -74.006, views: 87, clicks: 21 },
  { id: '12', businessName: 'Sunset Rooftop Bar', businessLogo: '🍹', title: 'Happy Hour: All Cocktails $5', description: 'Enjoy stunning sunset views with $5 cocktails from 4-7PM.', category: 'food', distance: '0.9 mi', expiresIn: 150, lat: 40.709, lng: -74.008, views: 345, clicks: 112 },
  { id: '13', businessName: 'Page Turner Books', businessLogo: '📚', title: 'Author Signing Event Today!', description: 'Meet bestselling author Sarah Chen. Free signed copies for first 20 guests.', category: 'events', distance: '0.6 mi', expiresIn: 200, lat: 40.7162, lng: -74.004, views: 223, clicks: 87 },
  { id: '14', businessName: 'Paws & Claws Pet Spa', businessLogo: '🐾', title: 'Grooming Special: $25 Bath & Trim', description: 'Full bath, trim, and nail clipping for small to medium dogs.', category: 'services', distance: '0.7 mi', expiresIn: 380, lat: 40.7105, lng: -74.009, views: 112, clicks: 34 },
  { id: '15', businessName: 'The Smoothie Stop', businessLogo: '🥤', title: 'Free Topping with Any Smoothie', description: 'Add any premium topping free — acai, chia seeds, granola, and more!', category: 'food', distance: '0.2 mi', expiresIn: 60, lat: 40.7132, lng: -74.006, views: 198, clicks: 82 },
];

export const mockBusinesses: Business[] = [
  { id: 'b1', name: 'Joe\'s Pizza', category: 'Food & Drink', logo: '🍕', totalPosts: 24, totalViews: 4523, totalClicks: 1234, rating: 4.8 },
  { id: 'b2', name: 'Urban Threads', category: 'Shopping', logo: '👕', totalPosts: 18, totalViews: 3456, totalClicks: 876, rating: 4.5 },
  { id: 'b3', name: 'Zen Yoga Studio', category: 'Fitness', logo: '🧘', totalPosts: 31, totalViews: 5678, totalClicks: 2345, rating: 4.9 },
  { id: 'b4', name: 'The Coffee House', category: 'Food & Drink', logo: '☕', totalPosts: 45, totalViews: 8901, totalClicks: 3456, rating: 4.7 },
  { id: 'b5', name: 'TechFix Pro', category: 'Services', logo: '🔧', totalPosts: 12, totalViews: 2345, totalClicks: 567, rating: 4.6 },
];
