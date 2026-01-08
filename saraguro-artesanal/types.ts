
export enum ArtisanshipType {
  Collar = 'Collar',
  Aretes = 'Aretes',
  Manilla = 'Manilla',
  Cartera = 'Cartera',
  Otro = 'Otro'
}

export enum OrderStatus {
  Pendiente = 'Pendiente',
  Enviado = 'Enviado',
  Entregado = 'Entregado'
}

export interface Product {
  id: string;
  name: string;
  type: ArtisanshipType;
  design: string;
  materials: string[];
  price: number;
  stock: number;
  artisan: string;
  image: string;
}

export interface Order {
  id: string;
  customerName: string;
  products: { productId: string; quantity: number }[];
  totalAmount: number;
  status: OrderStatus;
  paymentMethod: 'Efectivo' | 'Transferencia' | 'Tarjeta';
  date: string;
}

export interface CulturalEvent {
  id: string;
  title: string;
  date: string;
  location: string;
  description: string;
  image: string;
  featured: boolean;
}
