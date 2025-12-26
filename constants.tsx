
import { Product } from './types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Dimsum Bakar Mozzarella',
    price: 15000,
    description: 'Dimsum ayam premium dengan topping keju mozzarella yang lumer saat dibakar.',
    image: 'https://images.unsplash.com/photo-1541696432-82c6da8ce7bf?auto=format&fit=crop&q=80&w=800',
    category: 'cheese',
    isAvailable: true,
  },
  {
    id: '2',
    name: 'Dimsum Bakar Mentai',
    price: 18000,
    description: 'Dimsum dengan saus mentai spesial yang creamy dan smoky.',
    image: 'https://images.unsplash.com/photo-1626074353765-517a681e40be?auto=format&fit=crop&q=80&w=800',
    category: 'original',
    isAvailable: true,
  },
  {
    id: '3',
    name: 'Dimsum Bakar Cabe Garam',
    price: 14000,
    description: 'Sensasi pedas gurih cabe garam yang meresap hingga ke dalam.',
    image: 'https://images.unsplash.com/photo-1563245332-692739e73217?auto=format&fit=crop&q=80&w=800',
    category: 'spicy',
    isAvailable: true,
  }
];
