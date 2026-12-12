export const navigation = [
  { label: "خانه", href: "#home" },
  { label: "خدمات", href: "#services" },
  { label: "درباره ما", href: "#/about" },
  { label: "نمونه‌کارها", href: "#portfolio" },
  { label: "نظرات بیماران", href: "#testimonials" },
  { label: "تماس با ما", href: "#/contact" },
];

export const footerNavigation = [
  ...navigation.slice(0, -1),
  { label: "سوالات متداول", href: "#faq" },
  navigation[navigation.length - 1],
];
