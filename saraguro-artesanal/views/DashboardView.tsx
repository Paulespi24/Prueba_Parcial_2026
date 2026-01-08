
import React, { useMemo } from 'react';
import { BusinessLogic } from '../services/businessLogic';
import { TrendingUp, ShoppingCart, CheckCircle, Package } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, PieChart, Pie } from 'recharts';

const DashboardView: React.FC = () => {
  const stats = useMemo(() => BusinessLogic.getStats(), []);
  const products = useMemo(() => BusinessLogic.fetchAllProducts(), []);
  
  const chartData = [
    { name: 'Ventas Totales', value: stats.totalSales },
    { name: 'Pedidos', value: stats.totalOrders * 10 }, // Scale for visualization
  ];

  const stockData = products.slice(0, 5).map(p => ({
    name: p.name,
    stock: p.stock
  }));

  const COLORS = ['#f59e0b', '#10b981', '#6366f1', '#ec4899', '#8b5cf6'];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Ventas Totales" 
          value={`$${stats.totalSales.toFixed(2)}`} 
          icon={<TrendingUp className="text-amber-500" />} 
          color="bg-amber-50" 
        />
        <StatCard 
          title="Pedidos Totales" 
          value={stats.totalOrders.toString()} 
          icon={<ShoppingCart className="text-indigo-500" />} 
          color="bg-indigo-50" 
        />
        <StatCard 
          title="Pendientes" 
          value={stats.pendingOrders.toString()} 
          icon={<Package className="text-rose-500" />} 
          color="bg-rose-50" 
        />
        <StatCard 
          title="Completados" 
          value={stats.completedOrders.toString()} 
          icon={<CheckCircle className="text-emerald-500" />} 
          color="bg-emerald-50" 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-stone-200 shadow-sm">
          <h3 className="text-lg font-bold text-slate-800 mb-6">Niveles de Stock (Top 5)</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={stockData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} fontSize={12} tick={{ fill: '#64748b' }} />
                <YAxis axisLine={false} tickLine={false} fontSize={12} tick={{ fill: '#64748b' }} />
                <Tooltip cursor={{ fill: '#f8fafc' }} />
                <Bar dataKey="stock" radius={[4, 4, 0, 0]}>
                  {stockData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm">
          <h3 className="text-lg font-bold text-slate-800 mb-4">Actividad Reciente</h3>
          <div className="space-y-4">
            {BusinessLogic.fetchAllOrders().slice(-3).reverse().map((order) => (
              <div key={order.id} className="flex items-start gap-3 p-3 rounded-xl bg-stone-50">
                <div className="mt-1 w-2 h-2 rounded-full bg-amber-500"></div>
                <div>
                  <p className="text-sm font-semibold text-slate-700">Pedido {order.id}</p>
                  <p className="text-xs text-slate-500">Cliente: {order.customerName}</p>
                  <p className="text-xs font-medium text-amber-600 mt-1">${order.totalAmount.toFixed(2)}</p>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-6 py-2 px-4 text-sm font-medium text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors">
            Ver todo el historial
          </button>
        </div>
      </div>
    </div>
  );
};

const StatCard: React.FC<{ title: string; value: string; icon: React.ReactNode; color: string }> = ({ title, value, icon, color }) => (
  <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm flex items-center justify-between">
    <div>
      <p className="text-sm font-medium text-slate-500">{title}</p>
      <p className="text-2xl font-bold text-slate-800 mt-1">{value}</p>
    </div>
    <div className={`w-12 h-12 rounded-xl ${color} flex items-center justify-center`}>
      {icon}
    </div>
  </div>
);

export default DashboardView;
