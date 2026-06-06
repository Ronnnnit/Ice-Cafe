export interface DrinkItem {
  id: string;
  name: string;
  price: number;
  category: 'iced' | 'milkshakes' | 'mocktails';
  image: string;
  description: string;
  tag: string;
  ingredients: string[];
  nutritional: {
    calories: number;
    caffeine: number; // in mg
    sugar: number; // in g
  };
  customizable: boolean;
}

export interface DrinkCustomization {
  iceLevel: 'None' | 'Light' | 'Normal' | 'Extra Cold';
  sweetness: 'Untouched' | 'Half Sweet' | 'Standard' | 'Sweet Rush';
  milkProfile: 'Oat Milk' | 'Almond Cream' | 'Hokkaido Soy' | 'Standard Whole Milk';
  extraToppings: string[];
}

export interface CommunityReview {
  id: string;
  name: string;
  role: string;
  stars: number;
  text: string;
  avatarColor: string;
}
