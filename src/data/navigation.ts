export const navigation = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop" },
  { label: "Fruits", href: "/shop?category=fruits" },
  { label: "Vegetables", href: "/shop?category=vegetables" },
  { label: "Herbs & Greens", href: "/shop?category=herbs-greens" },
  { label: "Offers", href: "/shop?offers=true" },
  { label: "About", href: "/about" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

export const mainNavigation = navigation.filter(
  (item) => !item.href.includes("?")
);