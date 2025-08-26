export interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
  image: string;
  sizes: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}