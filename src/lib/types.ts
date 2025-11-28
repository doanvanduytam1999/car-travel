export type Service = {
  id: string;
  title: string;
  description: string;
  href: string;
  imagePlaceholderId: string;
};

export type GuidePost = {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  imagePlaceholderId: string;
};

export type Review = {
  quote: string;
  author: string;
  location: string;
};

export type ItineraryItem = {
  title: string;
  time: string;
  spots: string[];
};

export type Booking = {
  id?: string;
  serviceType: 'Đưa đón sân bay' | 'Thuê xe riêng' | 'Tour riêng' | 'Khác';
  name: string;
  phone: string;
  contactMethod?: 'Gọi' | 'Zalo' | 'WhatsApp';
  pickupDate?: string;
  pickupTime?: string;
  numAdults?: number;
  numChildren?: number;
  pickupLocation?: string;
  dropoffLocation?: string;
  notes?: string;
  createdAt: any; // Firestore ServerTimestamp
};
