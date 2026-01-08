
import { Product, Order, CulturalEvent, ArtisanshipType, OrderStatus } from '../types';

/**
 * CAPA DE DATOS (Layer 3)
 * Responsable de la persistencia y recuperación de datos (usando localStorage para simular DB).
 */

const STORAGE_KEYS = {
  PRODUCTS: 'saraguro_data_products',
  ORDERS: 'saraguro_data_orders',
  EVENTS: 'saraguro_data_events'
};

// Datos semilla iniciales
const initialProducts: Product[] = [
  {
    id: 'p1',
    name: 'Choker de Chakira Tradicional',
    type: ArtisanshipType.Collar,
    design: 'Geométrico Andino',
    materials: ['Chakira checa', 'Hilo nylon', 'Broche de plata'],
    price: 45.00,
    stock: 12,
    artisan: 'Rosa Guamán',
    image: 'https://picsum.photos/seed/saraguro1/400/400'
  },
  {
    id: 'p2',
    name: 'Aretes Sol y Luna',
    type: ArtisanshipType.Aretes,
    design: 'Simbología Solar',
    materials: ['Mostacilla', 'Ganchos hipoalergénicos'],
    price: 15.50,
    stock: 25,
    artisan: 'María Quizhpe',
    image: 'https://picsum.photos/seed/saraguro2/400/400'
  }
];

const initialEvents: CulturalEvent[] = [
  {
    id: 'e1',
    title: 'Feria Inti Raymi 2024',
    date: '2024-06-21',
    location: 'Plaza Central de Saraguro',
    description: 'Exposición anual de las mejores piezas de la asociación.',
    image: 'https://picsum.photos/seed/event1/800/400',
    featured: true
  }
];

// Helpers para LocalStorage
const load = <T>(key: string, defaultValue: T): T => {
  const saved = localStorage.getItem(key);
  return saved ? JSON.parse(saved) : defaultValue;
};

const save = <T>(key: string, data: T) => {
  localStorage.setItem(key, JSON.stringify(data));
};

export const DataLayer = {
  // --- PRODUCTOS ---
  getProducts: (): Product[] => {
    return load(STORAGE_KEYS.PRODUCTS, initialProducts);
  },
  
  getProductById: (id: string): Product | undefined => {
    return DataLayer.getProducts().find(p => p.id === id);
  },
  
  saveProduct: (product: Product) => {
    const products = DataLayer.getProducts();
    const idx = products.findIndex(p => p.id === product.id);
    if (idx >= 0) {
      products[idx] = product;
    } else {
      products.push(product);
    }
    save(STORAGE_KEYS.PRODUCTS, products);
  },

  // --- PEDIDOS ---
  getOrders: (): Order[] => {
    return load(STORAGE_KEYS.ORDERS, []);
  },
  
  saveOrder: (order: Order) => {
    const orders = DataLayer.getOrders();
    orders.push(order);
    save(STORAGE_KEYS.ORDERS, orders);
  },
  
  updateOrderStatus: (id: string, status: OrderStatus) => {
    const orders = DataLayer.getOrders();
    const order = orders.find(o => o.id === id);
    if (order) {
      order.status = status;
      save(STORAGE_KEYS.ORDERS, orders);
    }
  },

  // --- EVENTOS ---
  getEvents: (): CulturalEvent[] => {
    return load(STORAGE_KEYS.EVENTS, initialEvents);
  },
  
  saveEvent: (event: CulturalEvent) => {
    const events = DataLayer.getEvents();
    events.push(event);
    save(STORAGE_KEYS.EVENTS, events);
  }
};
