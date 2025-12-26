
export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  image: string;
  category: 'original' | 'spicy' | 'cheese' | 'mixed';
  isAvailable: boolean;
}

export type ViewState = 'home' | 'admin';
