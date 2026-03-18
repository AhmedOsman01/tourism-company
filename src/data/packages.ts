export type PackageType = "hajj" | "umrah" | "domestic";

export interface TourPackage {
  id: string;
  type: PackageType;
  name: {
    en: string;
    ar: string;
  };
  description: {
    en: string;
    ar: string;
  };
  price: number;
  duration: number; // in days
  images: string[];
  hotelName: {
    en: string;
    ar: string;
  };
  rating: number;
  featured: boolean;
  tags?: string[];
}

export const tourPackages: TourPackage[] = [
  {
    id: "h1",
    type: "hajj",
    name: { en: "Premium Hajj 2026", ar: "باقة الحج المميزة ٢٠٢٦" },
    description: {
      en: "Exquisite Hajj experience with 5-star hotels near Al-Haram.",
      ar: "تجربة حج رائعة مع فنادق ٥ نجوم بالقرب من الحرم.",
    },
    price: 250000,
    duration: 15,
    images: ["/images/packages/hajj-1.png"],
    hotelName: { en: "Conrad Makkah", ar: "كونراد مكة" },
    rating: 5,
    featured: true,
    tags: ["5 Star", "Shuttle Service"],
  },
  {
    id: "u1",
    type: "umrah",
    name: { en: "Ramadan Umrah Special", ar: "عمرة رمضان الخاصة" },
    description: {
      en: "Special Umrah package for the holy month of Ramadan.",
      ar: "باقة عمرة خاصة لشهر رمضان الفضيل.",
    },
    price: 45000,
    duration: 10,
    images: ["/images/packages/umrah-1.png"],
    hotelName: { en: "Hilton Makkah", ar: "هیلتون مكة" },
    rating: 4.8,
    featured: true,
    tags: ["Ramadan", "Group Tour"],
  },
  {
    id: "d1",
    type: "domestic",
    name: { en: "Sharm Weekend Escape", ar: "هروب عطلة نهاية الأسبوع لشرم" },
    description: {
      en: "All-inclusive weekend at Sharm El Sheikh's best beach resort.",
      ar: "عطلة نهاية أسبوع شاملة في أفضل منتجع شاطئي بشرم الشيخ.",
    },
    price: 8500,
    duration: 4,
    images: ["/images/destinations/sharm.png"],
    hotelName: { en: "Rixos Sharm", ar: "ريكسوس شرم" },
    rating: 4.9,
    featured: true,
    tags: ["All Inclusive", "Beach"],
  },
  {
    id: "d2",
    type: "domestic",
    name: { en: "Nile Cruise Adventure", ar: "مغامرة رحلة نيلية" },
    description: {
      en: "Luxurious Nile Cruise from Luxor to Aswan with guided tours.",
      ar: "رحلة نيلية فاخرة من الأقصر إلى أسوان مع جولات سياحية منظمة.",
    },
    price: 12000,
    duration: 7,
    images: ["/images/destinations/luxor.png"],
    hotelName: { en: "M/S Nile Goddess", ar: "إم إس نایل جوديس" },
    rating: 4.7,
    featured: true,
    tags: ["Nile Cruise", "Historical"],
  },
];
