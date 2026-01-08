
import React, { useState, useEffect } from 'react';
import { BusinessLogic } from '../services/businessLogic';
import { Product, ArtisanshipType } from '../types';
import { Search, Plus, X, ShoppingCart, Info, User, Layers, Hammer, Tag, Package } from 'lucide-react';

const CatalogView: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState<'Todos' | ArtisanshipType>('Todos');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);

  // Product Form State
  const [formData, setFormData] = useState({
    name: '',
    type: ArtisanshipType.Collar,
    price: 0,
    stock: 0,
    artisan: '',
    design: '',
    materials: ''
  });

  // Selection states
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  
  // Order Form State
  const [orderData, setOrderData] = useState({
    customerName: '',
    quantity: 1,
    paymentMethod: 'Efectivo' as 'Efectivo' | 'Transferencia' | 'Tarjeta'
  });

  useEffect(() => {
    refreshProducts();
  }, []);

  const refreshProducts = () => {
    setProducts(BusinessLogic.fetchAllProducts());
  };

  const handleAddProduct = () => {
    try {
      BusinessLogic.addProduct({
        name: formData.name,
        type: formData.type,
        price: Number(formData.price),
        stock: Number(formData.stock),
        artisan: formData.artisan,
        design: formData.design,
        materials: formData.materials.split(',').map(m => m.trim()),
        image: `https://picsum.photos/seed/${formData.name.replace(/\s/g, '')}/400/400`
      });
      refreshProducts();
      setIsModalOpen(false);
      setFormData({
        name: '', type: ArtisanshipType.Collar, price: 0, stock: 0, artisan: '', design: '', materials: ''
      });
    } catch (error: any) {
      alert(error.message);
    }
  };

  const handleOpenOrder = (product: Product) => {
    if (product.stock <= 0) {
      alert("Este producto no tiene stock disponible.");
      return;
    }
    setSelectedProduct(product);
    setOrderData({ customerName: '', quantity: 1, paymentMethod: 'Efectivo' });
    setIsOrderModalOpen(true);
  };

  const handleOpenDetails = (product: Product) => {
    setSelectedProduct(product);
    setIsDetailsModalOpen(true);
  };

  const handleCreateOrder = () => {
    if (!selectedProduct) return;
    try {
      BusinessLogic.createOrder({
        customerName: orderData.customerName,
        paymentMethod: orderData.paymentMethod,
        productItems: [{ id: selectedProduct.id, qty: orderData.quantity }]
      });
      refreshProducts();
      setIsOrderModalOpen(false);
      alert("¡Venta registrada con éxito!");
    } catch (error: any) {
      alert(error.message);
    }
  };

  const filteredProducts = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         p.artisan.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = activeCategory === 'Todos' || p.type === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const categories: ('Todos' | ArtisanshipType)[] = ['Todos', ...Object.values(ArtisanshipType)];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-6">
        {/* Search and Add Button */}
        <div className="flex flex-col sm:flex-row gap-4 justify-between items-center">
          <div className="relative w-full sm:w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Buscar por nombre o artesana..." 
              className="w-full pl-10 pr-4 py-2 bg-white border border-stone-200 rounded-xl focus:ring-2 focus:ring-amber-500 outline-none transition-all"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="w-full sm:w-auto flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-600 text-white px-6 py-2 rounded-xl font-semibold transition-colors shadow-lg shadow-amber-500/20"
          >
            <Plus size={18} />
            Nuevo Producto
          </button>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all border ${
                activeCategory === cat 
                ? 'bg-slate-800 text-white border-slate-800 shadow-md' 
                : 'bg-white text-slate-600 border-stone-200 hover:border-amber-400 hover:text-amber-600'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredProducts.map(product => (
          <div key={product.id} className="bg-white rounded-2xl overflow-hidden border border-stone-200 shadow-sm group hover:shadow-md transition-shadow">
            <div className="aspect-[4/3] relative overflow-hidden bg-stone-100">
              <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-amber-700">
                {product.type}
              </div>
            </div>
            
            <div className="p-5 space-y-3">
              <div className="flex justify-between items-start">
                <h4 className="font-bold text-slate-800 text-lg truncate pr-2" title={product.name}>{product.name}</h4>
                <p className="text-xl font-bold text-amber-600">${product.price.toFixed(2)}</p>
              </div>
              
              <div className="space-y-1">
                <p className="text-sm text-slate-500 flex items-center gap-2">
                   <User size={14} className="text-slate-400" />
                   <span className="font-medium text-slate-700">Artesana:</span> {product.artisan}
                </p>
                <p className="text-sm text-slate-500">
                  <span className="font-medium text-slate-700">Stock:</span> 
                  <span className={`ml-2 px-2 py-0.5 rounded-full text-xs font-bold ${product.stock < 10 ? 'bg-red-50 text-red-600' : 'bg-green-50 text-green-600'}`}>
                    {product.stock} unidades
                  </span>
                </p>
              </div>

              <div className="pt-4 flex gap-2">
                <button 
                  onClick={() => handleOpenDetails(product)}
                  className="flex-1 py-2 text-sm font-semibold border border-stone-200 text-slate-600 hover:bg-stone-50 rounded-lg transition-colors flex items-center justify-center gap-2"
                >
                  <Info size={16} /> Detalles
                </button>
                <button 
                  onClick={() => handleOpenOrder(product)}
                  disabled={product.stock <= 0}
                  className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-colors flex items-center justify-center gap-2 ${product.stock <= 0 ? 'bg-stone-200 text-stone-400 cursor-not-allowed' : 'bg-slate-800 text-white hover:bg-slate-900'}`}
                >
                  <ShoppingCart size={16} /> Vender
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Product Details Modal */}
      {isDetailsModalOpen && selectedProduct && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-2xl rounded-3xl overflow-hidden shadow-2xl animate-in zoom-in duration-300">
            <div className="relative h-48 sm:h-64 bg-stone-100">
               <img src={selectedProduct.image} className="w-full h-full object-cover" />
               <button 
                onClick={() => setIsDetailsModalOpen(false)} 
                className="absolute top-4 right-4 p-2 bg-white/20 backdrop-blur-md text-white hover:bg-white/40 rounded-full transition-all"
               >
                <X size={20} />
              </button>
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent">
                <h3 className="text-2xl font-bold text-white">{selectedProduct.name}</h3>
                <p className="text-amber-400 font-semibold">{selectedProduct.type}</p>
              </div>
            </div>

            <div className="p-8 grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="space-y-4">
                <DetailRow icon={<Layers size={18} className="text-amber-500" />} label="Diseño" value={selectedProduct.design} />
                <DetailRow icon={<Hammer size={18} className="text-amber-500" />} label="Materiales" value={selectedProduct.materials.join(', ')} />
                <DetailRow icon={<User size={18} className="text-amber-500" />} label="Artesana" value={selectedProduct.artisan} />
              </div>
              <div className="space-y-4">
                <DetailRow icon={<Tag size={18} className="text-amber-500" />} label="Precio" value={`$${selectedProduct.price.toFixed(2)}`} />
                <DetailRow icon={<Package size={18} className="text-amber-500" />} label="Stock Disponible" value={`${selectedProduct.stock} unidades`} isStock={true} stockValue={selectedProduct.stock} />
              </div>
            </div>

            <div className="p-6 bg-stone-50 border-t border-stone-100 flex justify-end gap-3">
              <button 
                onClick={() => setIsDetailsModalOpen(false)}
                className="px-6 py-2 text-sm font-semibold text-slate-600 hover:text-slate-800 transition-colors"
              >
                Cerrar
              </button>
              <button 
                onClick={() => { setIsDetailsModalOpen(false); handleOpenOrder(selectedProduct); }}
                className="bg-slate-800 text-white px-8 py-2 rounded-xl font-bold hover:bg-slate-900 transition-all flex items-center gap-2"
              >
                <ShoppingCart size={18} /> Registrar Venta
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Product Registration Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-lg rounded-3xl p-8 shadow-2xl animate-in zoom-in duration-300">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-bold text-slate-800">Registrar Artesanía</h3>
              <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-stone-100 rounded-full transition-colors">
                <X size={20} className="text-slate-400" />
              </button>
            </div>
            
            <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); handleAddProduct(); }}>
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="block text-sm font-medium text-slate-700 mb-1">Nombre del Producto</label>
                  <input type="text" required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full p-2.5 bg-stone-50 border border-stone-200 rounded-xl focus:ring-2 focus:ring-amber-500 outline-none" placeholder="Ej: Collar de Símbolos" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Categoría</label>
                  <select value={formData.type} onChange={e => setFormData({...formData, type: e.target.value as ArtisanshipType})} className="w-full p-2.5 bg-stone-50 border border-stone-200 rounded-xl focus:ring-2 focus:ring-amber-500 outline-none">
                    {Object.values(ArtisanshipType).map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Precio ($)</label>
                  <input type="number" step="0.01" required value={formData.price} onChange={e => setFormData({...formData, price: Number(e.target.value)})} className="w-full p-2.5 bg-stone-50 border border-stone-200 rounded-xl focus:ring-2 focus:ring-amber-500 outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Stock Inicial</label>
                  <input type="number" required value={formData.stock} onChange={e => setFormData({...formData, stock: Number(e.target.value)})} className="w-full p-2.5 bg-stone-50 border border-stone-200 rounded-xl focus:ring-2 focus:ring-amber-500 outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Artesana</label>
                  <input type="text" required value={formData.artisan} onChange={e => setFormData({...formData, artisan: e.target.value})} className="w-full p-2.5 bg-stone-50 border border-stone-200 rounded-xl focus:ring-2 focus:ring-amber-500 outline-none" placeholder="Nombre" />
                </div>
                <div className="col-span-2">
                  <label className="block text-sm font-medium text-slate-700 mb-1">Diseño</label>
                  <input type="text" value={formData.design} onChange={e => setFormData({...formData, design: e.target.value})} className="w-full p-2.5 bg-stone-50 border border-stone-200 rounded-xl focus:ring-2 focus:ring-amber-500 outline-none" />
                </div>
                <div className="col-span-2">
                  <label className="block text-sm font-medium text-slate-700 mb-1">Materiales (separados por coma)</label>
                  <input type="text" value={formData.materials} onChange={e => setFormData({...formData, materials: e.target.value})} className="w-full p-2.5 bg-stone-50 border border-stone-200 rounded-xl focus:ring-2 focus:ring-amber-500 outline-none" />
                </div>
              </div>
              <div className="pt-6">
                <button type="submit" className="w-full bg-amber-500 text-white py-3 rounded-xl font-bold text-lg hover:bg-amber-600 transition-colors shadow-lg">
                  Guardar en Catálogo
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Order Registration Modal */}
      {isOrderModalOpen && selectedProduct && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-md rounded-3xl p-8 shadow-2xl animate-in zoom-in duration-300">
            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-emerald-100 rounded-xl flex items-center justify-center text-emerald-600">
                  <ShoppingCart size={20} />
                </div>
                <h3 className="text-xl font-bold text-slate-800">Registrar Venta</h3>
              </div>
              <button onClick={() => setIsOrderModalOpen(false)} className="p-2 hover:bg-stone-100 rounded-full transition-colors">
                <X size={20} className="text-slate-400" />
              </button>
            </div>
            
            <div className="mb-6 p-4 bg-stone-50 rounded-2xl flex gap-4">
              <img src={selectedProduct.image} className="w-16 h-16 rounded-xl object-cover" />
              <div>
                <p className="font-bold text-slate-800">{selectedProduct.name}</p>
                <p className="text-sm text-slate-500">Precio: ${selectedProduct.price.toFixed(2)}</p>
                <p className="text-xs text-amber-600 font-medium">Stock: {selectedProduct.stock} disp.</p>
              </div>
            </div>

            <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); handleCreateOrder(); }}>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Nombre del Cliente (Local/Turista)</label>
                <input 
                  type="text" 
                  required 
                  value={orderData.customerName} 
                  onChange={e => setOrderData({...orderData, customerName: e.target.value})} 
                  className="w-full p-2.5 bg-stone-50 border border-stone-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none" 
                  placeholder="Ej: Juan Pérez" 
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Cantidad</label>
                  <input 
                    type="number" 
                    min="1" 
                    max={selectedProduct.stock} 
                    required 
                    value={orderData.quantity} 
                    onChange={e => setOrderData({...orderData, quantity: Number(e.target.value)})} 
                    className="w-full p-2.5 bg-stone-50 border border-stone-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none" 
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Total</label>
                  <div className="w-full p-2.5 bg-stone-100 border border-stone-200 rounded-xl font-bold text-slate-700">
                    ${(selectedProduct.price * orderData.quantity).toFixed(2)}
                  </div>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Forma de Pago</label>
                <select 
                  value={orderData.paymentMethod} 
                  onChange={e => setOrderData({...orderData, paymentMethod: e.target.value as any})} 
                  className="w-full p-2.5 bg-stone-50 border border-stone-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none"
                >
                  <option value="Efectivo">Efectivo</option>
                  <option value="Transferencia">Transferencia</option>
                  <option value="Tarjeta">Tarjeta</option>
                </select>
              </div>
              
              <div className="pt-6">
                <button type="submit" className="w-full bg-emerald-600 text-white py-3 rounded-xl font-bold text-lg hover:bg-emerald-700 transition-colors shadow-lg">
                  Confirmar Venta
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

const DetailRow: React.FC<{ icon: React.ReactNode; label: string; value: string; isStock?: boolean; stockValue?: number }> = ({ icon, label, value, isStock, stockValue }) => (
  <div className="flex items-start gap-3">
    <div className="mt-1">{icon}</div>
    <div>
      <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">{label}</p>
      {isStock ? (
        <span className={`text-sm font-bold ${stockValue! < 10 ? 'text-red-600' : 'text-slate-700'}`}>
          {value}
        </span>
      ) : (
        <p className="text-sm font-medium text-slate-700 leading-relaxed">{value}</p>
      )}
    </div>
  </div>
);

export default CatalogView;
