export type DishCategory = 'staple' | 'meat' | 'vegetable' | 'drink';

export interface Dish {
  id: string;
  name: string;
  price: number;
  calories: number;
  category: DishCategory;
  image: string;
  description?: string;
}

export interface CartItem extends Dish {
  quantity: number;
}

export interface CategoryOption {
  key: 'all' | DishCategory;
  name: string;
  icon: string;
}

export type SortOrder = 'default' | 'price-asc' | 'price-desc';
