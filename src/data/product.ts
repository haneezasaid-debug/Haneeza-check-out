import { CartItem } from '../types';
import heraImage from '../assets/images/hera_dress_top_1784964301910.jpg';

export const INITIAL_PRODUCT: CartItem = {
  id: 'haneeza-hera-xs',
  name: 'Hera Dress Top',
  size: 'XS',
  color: 'Midnight Slate & Teal',
  price: 72.00,
  quantity: 1,
  image: heraImage,
  inStock: true,
  sku: 'HNZ-HERA-XS-01',
};

export const FREE_SHIPPING_THRESHOLD = 150.00;
