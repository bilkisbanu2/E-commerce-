export interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  discount?: string;
  image: string;
  category: string;
}

export interface Category {
  id: number;
  name: string;
  image: string;
}
