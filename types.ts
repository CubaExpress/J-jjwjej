export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface UserFormData {
  name: string;
  address: string;
  email: string;
  phone: string;
  paymentMethod: 'transferencia' | 'efectivo' | 'tarjeta';
}

export interface NavigationLink {
  name: string;
  path: string;
}