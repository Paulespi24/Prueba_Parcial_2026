
import React, { useState, useEffect } from 'react';
import { LayoutDashboard, ShoppingBag, ClipboardList, Calendar, Menu, X, PlusCircle, Sparkles } from 'lucide-react';
import { BusinessLogic } from './services/businessLogic';
import { ArtisanshipType, Product, Order, CulturalEvent, OrderStatus } from './types';
import DashboardView from './views/DashboardView';
import CatalogView from './views/CatalogView';
import OrdersView from './views/OrdersView';
import EventsView from './views/EventsView';

/**
 * CAPA DE PRESENTACIÓN (Layer 1)
 * Punto de entrada de la interfaz de usuario.
 */

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'catalog' | 'orders' | 'events'>('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  return (
    <div className="flex h-screen bg-stone-50 overflow-hidden">
      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-20 lg:hidden"
          onClick={toggleSidebar}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed inset-y-0 left-0 transform ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        lg:relative lg:translate-x-0 transition duration-200 ease-in-out
        w-64 bg-slate-900 text-white z-30 flex flex-col
      `}>
        <div className="p-6 flex items-center gap-3">
          <div className="w-10 h-10 bg-amber-500 rounded-lg flex items-center justify-center">
            <Sparkles className="text-white" />
          </div>
          <div>
            <h1 className="font-bold text-lg leading-tight">Saraguro</h1>
            <p className="text-slate-400 text-xs uppercase tracking-widest">Artesanal</p>
          </div>
        </div>

        <nav className="flex-1 px-4 mt-6 space-y-2">
          <SidebarItem 
            icon={<LayoutDashboard size={20} />} 
            label="Panel de Control" 
            active={activeTab === 'dashboard'} 
            onClick={() => { setActiveTab('dashboard'); setIsSidebarOpen(false); }}
          />
          <SidebarItem 
            icon={<ShoppingBag size={20} />} 
            label="Catálogo" 
            active={activeTab === 'catalog'} 
            onClick={() => { setActiveTab('catalog'); setIsSidebarOpen(false); }}
          />
          <SidebarItem 
            icon={<ClipboardList size={20} />} 
            label="Ventas y Pedidos" 
            active={activeTab === 'orders'} 
            onClick={() => { setActiveTab('orders'); setIsSidebarOpen(false); }}
          />
          <SidebarItem 
            icon={<Calendar size={20} />} 
            label="Eventos y Ferias" 
            active={activeTab === 'events'} 
            onClick={() => { setActiveTab('events'); setIsSidebarOpen(false); }}
          />
        </nav>

        <div className="p-4 border-t border-slate-800">
          <div className="bg-slate-800 rounded-xl p-4 flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-amber-200 text-amber-900 flex items-center justify-center font-bold">
              AS
            </div>
            <div>
              <p className="text-sm font-medium">Asociación Saraguro</p>
              <p className="text-xs text-slate-400">Admin</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-white border-b border-stone-200 h-16 flex items-center justify-between px-6 shrink-0">
          <button onClick={toggleSidebar} className="lg:hidden text-slate-500">
            <Menu size={24} />
          </button>
          
          <div className="flex-1 flex justify-center lg:justify-start">
             <h2 className="text-lg font-semibold text-slate-800 capitalize">
                {activeTab === 'dashboard' ? 'Resumen General' : 
                 activeTab === 'catalog' ? 'Catálogo de Artesanías' : 
                 activeTab === 'orders' ? 'Gestión de Pedidos' : 'Calendario Cultural'}
             </h2>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-xs text-slate-400 hidden sm:inline-block">V1.0</span>
            <div className="w-8 h-8 bg-stone-100 rounded-full flex items-center justify-center text-slate-500">
              <span className="sr-only">Notificaciones</span>
              <div className="w-2 h-2 bg-red-500 rounded-full"></div>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
          {activeTab === 'dashboard' && <DashboardView />}
          {activeTab === 'catalog' && <CatalogView />}
          {activeTab === 'orders' && <OrdersView />}
          {activeTab === 'events' && <EventsView />}
        </div>
      </main>
    </div>
  );
};

const SidebarItem: React.FC<{ icon: React.ReactNode; label: string; active: boolean; onClick: () => void }> = ({ icon, label, active, onClick }) => (
  <button
    onClick={onClick}
    className={`
      w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200
      ${active ? 'bg-amber-500 text-white shadow-lg shadow-amber-500/20' : 'text-slate-400 hover:bg-slate-800 hover:text-white'}
    `}
  >
    {icon}
    <span className="font-medium">{label}</span>
  </button>
);

export default App;
