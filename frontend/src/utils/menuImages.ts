export const CATEGORY_IMAGES: Record<string, string> = {
  'Fresh Juices': '/assets/generated/menu-juices.dim_600x400.png',
  'Ice Creams': '/assets/generated/menu-icecream.dim_600x400.png',
  'Milk Shakes': '/assets/generated/menu-milkshakes.dim_600x400.png',
  'Mojito Mocktails': '/assets/generated/menu-mojitos.dim_600x400.png',
  'Special Milkshakes': '/assets/generated/menu-specialshakes.dim_600x400.png',
  'Special Kunafa Treats': '/assets/generated/menu-kunafa.dim_600x400.png',
  'Falooda': '/assets/generated/menu-falooda.dim_600x400.png',
  'Brownies': '/assets/generated/menu-brownies.dim_600x400.png',
  'Specials': '/assets/generated/menu-specials.dim_600x400.png',
  'Fruit Salads': '/assets/generated/menu-fruitsalad.dim_600x400.png',
  'Veg Starters': '/assets/generated/menu-vegstarters.dim_600x400.png',
  'Veg Chinese Main': '/assets/generated/menu-vegchinese.dim_600x400.png',
  'Non-Veg Starters': '/assets/generated/menu-nonvegstarters.dim_600x400.png',
  'Non-Veg Chinese': '/assets/generated/menu-nonvegchinese.dim_600x400.png',
};

export function getCategoryImage(category: string): string {
  return CATEGORY_IMAGES[category] ?? '/assets/generated/menu-juices.dim_600x400.png';
}

export const CATEGORY_EMOJIS: Record<string, string> = {
  'Fresh Juices': '🧃',
  'Ice Creams': '🍦',
  'Milk Shakes': '🥤',
  'Mojito Mocktails': '🍹',
  'Special Milkshakes': '🥤',
  'Special Kunafa Treats': '🥮',
  'Falooda': '🍮',
  'Brownies': '🍰',
  'Specials': '🥭',
  'Fruit Salads': '🥗',
  'Veg Starters': '🥢',
  'Veg Chinese Main': '🍚',
  'Non-Veg Starters': '🍗',
  'Non-Veg Chinese': '🍜',
};
