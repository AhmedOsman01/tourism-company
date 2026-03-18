export interface Destination {
  id: string;
  slug: string;
  name: {
    en: string;
    ar: string;
  };
  description: {
    en: string;
    ar: string;
  };
  image: string;
  featured: boolean;
}

export const destinations: Destination[] = [
  {
    id: "1",
    slug: "cairo",
    name: { en: "Cairo", ar: "القاهرة" },
    description: {
      en: "The heart of Egypt, home to the Great Pyramids and ancient treasures.",
      ar: "قلب مصر، موطن الأهرامات العظيمة والكنوز القديمة.",
    },
    image: "/images/destinations/cairo.png",
    featured: true,
  },
  {
    id: "2",
    slug: "luxor-aswan",
    name: { en: "Luxor & Aswan", ar: "الأقصر وأسوان" },
    description: {
      en: "Sail the Nile and explore the world's largest open-air museum.",
      ar: "أبحر في النيل واستكشف أكبر متحف مفتوح في العالم.",
    },
    image: "/images/destinations/luxor.png",
    featured: true,
  },
  {
    id: "3",
    slug: "hurghada",
    name: { en: "Hurghada", ar: "الغردقة" },
    description: {
      en: "Crystal clear waters, coral reefs, and year-round sunshine.",
      ar: "مياه صافية وشعاب مرجانية وأشعة شمس طوال العام.",
    },
    image: "/images/destinations/hurghada.png",
    featured: true,
  },
  {
    id: "4",
    slug: "sharm-el-sheikh",
    name: { en: "Sharm El Sheikh", ar: "شرم الشيخ" },
    description: {
      en: "The City of Peace, offering world-class diving and luxury resorts.",
      ar: "مدينة السلام، التي توفر غوصاً على مستوى عالمي ومنتجعات فاخرة.",
    },
    image: "/images/destinations/sharm.png",
    featured: true,
  },
];
