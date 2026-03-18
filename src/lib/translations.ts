export const translations = {
  en: {
    nav: {
      home: "Home",
      hajj: "Hajj",
      umrah: "Umrah",
      domestic: "Domestic Tours",
      destinations: "Destinations",
      about: "About Us",
      blog: "Blog",
      contact: "Contact",
      login: "Login",
      register: "Register",
    },
    hero: {
      title: "Discover the Magic of Egypt",
      subtitle: "Hajj, Umrah, and Unforgettable Domestic Adventures",
      cta: "Book Your Trip",
      searchPlaceholder: "Where do you want to go?",
    },
    common: {
      loading: "Loading...",
      error: "An error occurred",
      success: "Success",
      viewDetails: "View Details",
      bookNow: "Book Now",
      priceFrom: "From",
      currency: "EGP",
    },
    footer: {
      aboutCompany: "We provide the best tourism services in Egypt, including Hajj, Umrah and domestic trips with high quality and competitive prices.",
      quickLinks: "Quick Links",
      contactUs: "Contact Us",
      newsletter: "Newsletter",
      subscribe: "Subscribe",
      rights: "All rights reserved",
    }
  },
  ar: {
    nav: {
      home: "الرئيسية",
      hajj: "الحج",
      umrah: "العمرة",
      domestic: "السياحة الداخلية",
      destinations: "الوجهات",
      about: "من نحن",
      blog: "المدونة",
      contact: "اتصل بنا",
      login: "تسجيل الدخول",
      register: "إنشاء حساب",
    },
    hero: {
      title: "اكتشف سحر مصر",
      subtitle: "رحلات الحج والعمرة ومغامرات داخلية لا تُنسى",
      cta: "احجز رحلتك الآن",
      searchPlaceholder: "إلى أين تريد الذهاب؟",
    },
    common: {
      loading: "جاري التحميل...",
      error: "حدث خطأ ما",
      success: "تم بنجاح",
      viewDetails: "عرض التفاصيل",
      bookNow: "احجز الآن",
      priceFrom: "تبدأ من",
      currency: "جنيه",
    },
    footer: {
      aboutCompany: "نحن نقدم أفضل خدمات السياحة في مصر، بما في ذلك رحلات الحج والعمرة والرحلات الداخلية بجودة عالية وأسعار تنافسية.",
      quickLinks: "روابط سريعة",
      contactUs: "اتصل بنا",
      newsletter: "النشرة الإخبارية",
      subscribe: "اشترك",
      rights: "جميع الحقوق محفوظة",
    }
  }
};

export type Language = "en" | "ar";
export type TranslationType = typeof translations.en;
