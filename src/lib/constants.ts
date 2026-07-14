export const CATEGORIES = [
  'Breakfast',
  'Lunch',
  'Dinner',
  'Dessert',
  'Snacks',
  'Appetizer',
  'Soup',
  'Salad',
  'Beverage',
  'Baking',
] as const;

export const CUISINES = [
  'Italian',
  'Chinese',
  'Indian',
  'Mexican',
  'American',
  'French',
  'Japanese',
  'Thai',
  'Mediterranean',
  'Middle Eastern',
  'Korean',
  'Spanish',
  'Greek',
  'Brazilian',
  'Bangladeshi',
] as const;

export const DIFFICULTY_LEVELS = ['Easy', 'Medium', 'Hard'] as const;

export const SORT_OPTIONS = [
  { label: 'Newest First', value: 'newest' },
  { label: 'Oldest First', value: 'oldest' },
  { label: 'Quickest to Cook', value: 'quickest' },
  { label: 'Longest to Cook', value: 'longest' },
] as const;

export const CATEGORY_ICONS: Record<string, string> = {
  Breakfast: '🌅',
  Lunch: '☀️',
  Dinner: '🌙',
  Dessert: '🍰',
  Snacks: '🍿',
  Appetizer: '🥗',
  Soup: '🍲',
  Salad: '🥙',
  Beverage: '🥤',
  Baking: '🍞',
};

export const DIFFICULTY_BADGE: Record<string, 'success' | 'warning' | 'danger'> = {
  Easy: 'success',
  Medium: 'warning',
  Hard: 'danger',
};

export const DEMO_CREDENTIALS = {
  email: 'demo@yummyshare.com',
  password: 'Demo@1234',
};
