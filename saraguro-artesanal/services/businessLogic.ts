
import { DataLayer } from './dataLayer';
import { Product, Order, OrderStatus, ArtisanshipType, CulturalEvent } from '../types';

/**
 * CAPA DE LÓGICA DE NEGOCIO (Layer 2)
 * Procesa peticiones, aplica reglas de negocio y comunica con la capa de datos.
 */

export const BusinessLogic = {
  // --- GESTIÓN DE CATÁLOGO ---
  fetchAllProducts: () => {
    return DataLayer.getProducts();
  },

  addProduct: (productData: Omit<Product, 'id'>) => {
    // Validaciones de negocio
    if (productData.price <= 0) throw new Error("El precio debe ser mayor a cero.");
    if (productData.stock < 0) throw new Error("El stock no puede ser negativo.");
    if (!productData.name.trim()) throw new Error("El nombre del producto es obligatorio.");

    const newProduct: Product = {
      ...productData,
      id: `prod-${Date.now()}`
    };

    DataLayer.saveProduct(newProduct);
    return newProduct;
  },

  updateStock: (productId: string, quantityChange: number) => {
    const product = DataLayer.getProductById(productId);
    if (!product) throw new Error("Producto no encontrado.");
    
    const newStock = product.stock + quantityChange;
    if (newStock < 0) throw new Error(`Stock insuficiente para ${product.name}.`);
    
    product.stock = newStock;
    DataLayer.saveProduct(product);
  },

  // --- GESTIÓN DE PEDIDOS ---
  fetchAllOrders: () => {
    return DataLayer.getOrders();
  },

  createOrder: (orderData: { customerName: string; productItems: { id: string; qty: number }[]; paymentMethod: 'Efectivo' | 'Transferencia' | 'Tarjeta' }) => {
    if (!orderData.customerName.trim()) throw new Error("El nombre del cliente es obligatorio.");
    if (orderData.productItems.length === 0) throw new Error("Debe seleccionar al menos un producto.");

    let totalCalculated = 0;
    const finalItems = orderData.productItems.map(item => {
      const p = DataLayer.getProductById(item.id);
      if (!p) throw new Error(`El producto con ID ${item.id} ya no existe.`);
      if (p.stock < item.qty) throw new Error(`No hay suficiente stock para ${p.name}.`);
      
      totalCalculated += p.price * item.qty;
      
      // Regla de Negocio: Reducir stock al vender
      BusinessLogic.updateStock(p.id, -item.qty);
      
      return { productId: item.id, quantity: item.qty };
    });

    const newOrder: Order = {
      id: `VNT-${Math.floor(1000 + Math.random() * 9000)}`,
      customerName: orderData.customerName,
      products: finalItems,
      totalAmount: totalCalculated,
      status: OrderStatus.Pendiente,
      paymentMethod: orderData.paymentMethod,
      date: new Date().toISOString().split('T')[0]
    };

    DataLayer.saveOrder(newOrder);
    return newOrder;
  },

  updateOrderStatus: (orderId: string, status: OrderStatus) => {
    DataLayer.updateOrderStatus(orderId, status);
  },

  // --- GESTIÓN DE EVENTOS ---
  fetchEvents: () => {
    return DataLayer.getEvents();
  },

  addEvent: (eventData: Omit<CulturalEvent, 'id'>) => {
    if (!eventData.title.trim()) throw new Error("El título del evento es obligatorio.");
    
    const newEvent: CulturalEvent = {
      ...eventData,
      id: `evt-${Date.now()}`
    };

    DataLayer.saveEvent(newEvent);
    return newEvent;
  },

  // --- ESTADÍSTICAS ---
  getStats: () => {
    const orders = DataLayer.getOrders();
    const totalSales = orders.reduce((acc, curr) => acc + curr.totalAmount, 0);
    
    return {
      totalSales,
      completedOrders: orders.filter(o => o.status === OrderStatus.Entregado).length,
      pendingOrders: orders.filter(o => o.status === OrderStatus.Pendiente).length,
      totalOrders: orders.length
    };
  }
};
