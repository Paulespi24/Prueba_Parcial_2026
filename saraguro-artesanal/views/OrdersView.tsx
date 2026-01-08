
import React, { useState, useMemo, useEffect } from 'react';
import { BusinessLogic } from '../services/businessLogic';
import { Order, OrderStatus, Product } from '../types';
import { Filter, Download, User, Calendar as CalendarIcon, PackageCheck, Truck, Clock, ShoppingBag } from 'lucide-react';

const OrdersView: React.FC = () => {
  const [orders, setOrders] = useState<Order[]>(BusinessLogic.fetchAllOrders());
  const [products, setProducts] = useState<Product[]>(BusinessLogic.fetchAllProducts());
  const [filter, setFilter] = useState<'Todos' | OrderStatus>('Todos');

  const refreshOrders = () => {
    setOrders(BusinessLogic.fetchAllOrders());
  };

  useEffect(() => {
    setProducts(BusinessLogic.fetchAllProducts());
  }, []);

  const handleStatusChange = (orderId: string, newStatus: OrderStatus) => {
    try {
      BusinessLogic.updateOrderStatus(orderId, newStatus);
      refreshOrders();
    } catch (error) {
      alert("Error al actualizar el estado");
    }
  };

  const getProductName = (productId: string) => {
    return products.find(p => p.id === productId)?.name || 'Producto no encontrado';
  };

  const filteredOrders = useMemo(() => {
    let list = [...orders].reverse(); // Los más recientes primero
    if (filter === 'Todos') return list;
    return list.filter(o => o.status === filter);
  }, [orders, filter]);

  const getStatusIcon = (status: OrderStatus) => {
    switch (status) {
      case OrderStatus.Pendiente: return <Clock size={14} />;
      case OrderStatus.Enviado: return <Truck size={14} />;
      case OrderStatus.Entregado: return <PackageCheck size={14} />;
    }
  };

  const getStatusStyles = (status: OrderStatus) => {
    switch (status) {
      case OrderStatus.Pendiente: return 'bg-amber-100 text-amber-700 border-amber-200';
      case OrderStatus.Enviado: return 'bg-indigo-100 text-indigo-700 border-indigo-200';
      case OrderStatus.Entregado: return 'bg-emerald-100 text-emerald-700 border-emerald-200';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row gap-4 justify-between items-center bg-white p-4 rounded-2xl border border-stone-200 shadow-sm">
        <div className="flex items-center gap-2">
          <Filter size={18} className="text-slate-400" />
          <div className="flex bg-stone-100 p-1 rounded-lg">
            {['Todos', ...Object.values(OrderStatus)].map(opt => (
              <button 
                key={opt}
                onClick={() => setFilter(opt as any)}
                className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${filter === opt ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>
        <button className="flex items-center gap-2 text-slate-600 bg-stone-50 border border-stone-200 px-4 py-2 rounded-xl text-sm font-semibold hover:bg-stone-100 transition-colors">
          <Download size={16} /> Exportar Reporte
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-stone-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-stone-50 border-b border-stone-100">
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">ID Pedido</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Cliente</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Fecha</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Producto</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Monto</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Pago</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Estado</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {filteredOrders.length > 0 ? filteredOrders.map((order) => (
                <tr key={order.id} className="hover:bg-stone-50/50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="font-mono text-xs font-bold text-indigo-600 bg-indigo-50 px-2 py-1 rounded">#{order.id}</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 bg-stone-100 rounded-full flex items-center justify-center text-slate-400">
                        <User size={14} />
                      </div>
                      <span className="text-sm font-medium text-slate-700">{order.customerName}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-1.5 text-slate-500 text-sm">
                      <CalendarIcon size={14} />
                      {order.date}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <ShoppingBag size={14} className="text-slate-400 shrink-0" />
                      <div className="flex flex-col">
                        {order.products.map((p, idx) => (
                          <span key={idx} className="text-sm text-slate-600 truncate max-w-[200px]">
                            {getProductName(p.productId)} {p.quantity > 1 ? `(x${p.quantity})` : ''}
                          </span>
                        ))}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-sm font-bold text-slate-800">${order.totalAmount.toFixed(2)}</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-xs font-medium text-slate-500 bg-stone-100 px-2 py-1 rounded-md">{order.paymentMethod}</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className={`inline-flex items-center gap-2 px-2 py-1 rounded-lg border ${getStatusStyles(order.status)}`}>
                      <span className="shrink-0">{getStatusIcon(order.status)}</span>
                      <select 
                        value={order.status}
                        onChange={(e) => handleStatusChange(order.id, e.target.value as OrderStatus)}
                        className="bg-transparent text-xs font-bold outline-none cursor-pointer pr-1"
                      >
                        {Object.values(OrderStatus).map(st => (
                          <option key={st} value={st} className="text-slate-800 bg-white">{st}</option>
                        ))}
                      </select>
                    </div>
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center text-slate-400 text-sm">
                    No se encontraron registros en esta categoría.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default OrdersView;
