
import React, { useState, useEffect } from 'react';
import { BusinessLogic } from '../services/businessLogic';
import { MapPin, Calendar, ExternalLink, Trophy, Users, Sparkles, Plus, X } from 'lucide-react';
import { CulturalEvent } from '../types';

const EventsView: React.FC = () => {
  const [events, setEvents] = useState<CulturalEvent[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // Form State
  const [formData, setFormData] = useState({
    title: '',
    date: '',
    location: '',
    description: '',
    featured: false
  });

  useEffect(() => {
    refreshEvents();
  }, []);

  const refreshEvents = () => {
    setEvents(BusinessLogic.fetchEvents());
  };

  const handleAddEvent = () => {
    try {
      BusinessLogic.addEvent({
        title: formData.title,
        date: formData.date,
        location: formData.location,
        description: formData.description,
        featured: formData.featured,
        image: `https://picsum.photos/seed/${formData.title.replace(/\s/g, '')}/800/400`
      });
      refreshEvents();
      setIsModalOpen(false);
      setFormData({
        title: '',
        date: '',
        location: '',
        description: '',
        featured: false
      });
    } catch (error: any) {
      alert(error.message);
    }
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      <div className="relative rounded-3xl overflow-hidden aspect-[21/9] flex items-center p-8 sm:p-12">
        <img 
          src="https://picsum.photos/seed/saraguro_promo/1200/500" 
          alt="Saraguro Culture" 
          className="absolute inset-0 w-full h-full object-cover brightness-50"
        />
        <div className="relative z-10 text-white space-y-4">
          <div className="inline-block bg-amber-500 px-4 py-1 rounded-full text-xs font-bold tracking-widest uppercase">
            Visibilidad Cultural
          </div>
          <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight">Promovemos lo Nuestro</h2>
          <p className="max-w-xl text-lg text-slate-200">
            Cada pieza de bisutería cuenta una historia. Gestionamos ferias y eventos para que el arte de Saraguro llegue a todo el mundo.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-6">
          <h3 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
            <Calendar className="text-amber-500" /> Próximos Eventos
          </h3>
          
          <div className="space-y-4">
            {events.map(event => (
              <div key={event.id} className="bg-white border border-stone-200 rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow group animate-in slide-in-from-bottom-2 duration-300">
                <div className="flex gap-4">
                  <div className="w-24 h-24 rounded-xl overflow-hidden flex-shrink-0 bg-stone-100">
                    <img src={event.image} alt={event.title} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 space-y-2">
                    <div className="flex justify-between items-start">
                      <h4 className="font-bold text-slate-800 group-hover:text-amber-600 transition-colors">{event.title}</h4>
                      {event.featured && <Sparkles size={14} className="text-amber-500" />}
                    </div>
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <Calendar size={14} /> {event.date}
                      <span className="mx-1">•</span>
                      <MapPin size={14} /> {event.location}
                    </div>
                    <p className="text-sm text-slate-600 line-clamp-2">{event.description}</p>
                    <button className="text-xs font-bold text-indigo-600 flex items-center gap-1 hover:underline">
                      Ver detalles <ExternalLink size={12} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button 
            onClick={() => setIsModalOpen(true)}
            className="w-full py-4 border-2 border-dashed border-stone-300 rounded-2xl text-slate-500 font-medium hover:border-amber-400 hover:text-amber-600 transition-all flex items-center justify-center gap-2"
          >
             <Plus size={18} /> Registrar nueva feria o evento
          </button>
        </div>

        <div className="space-y-6">
          <h3 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
            <Trophy className="text-amber-500" /> Logros de la Asociación
          </h3>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-slate-900 text-white p-6 rounded-3xl space-y-2">
              <Users className="text-amber-400 mb-2" size={32} />
              <p className="text-3xl font-bold">45+</p>
              <p className="text-slate-400 text-sm">Artesanas Activas</p>
            </div>
            <div className="bg-amber-500 text-white p-6 rounded-3xl space-y-2">
              <Sparkles className="text-white/80 mb-2" size={32} />
              <p className="text-3xl font-bold">12</p>
              <p className="text-white/80 text-sm">Ferias Anuales</p>
            </div>
          </div>

          <div className="bg-indigo-50 border border-indigo-100 p-6 rounded-3xl">
            <h4 className="font-bold text-indigo-900 mb-2">Producto Destacado del Mes</h4>
            <p className="text-indigo-800 text-sm mb-4">
              La colección "Inti Raymi" ha superado las expectativas de ventas este trimestre.
            </p>
            <div className="flex items-center gap-3">
               <img src="https://picsum.photos/seed/highlight/100/100" className="w-12 h-12 rounded-full border-2 border-white" alt="Featured" />
               <div className="text-xs">
                 <p className="font-bold text-indigo-900">Choker Ancestral</p>
                 <p className="text-indigo-600">Por Rosa Guamán</p>
               </div>
            </div>
          </div>
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-lg rounded-3xl p-8 shadow-2xl animate-in zoom-in duration-300">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-bold text-slate-800">Registrar Evento Cultural</h3>
              <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-stone-100 rounded-full transition-colors">
                <X size={20} className="text-slate-400" />
              </button>
            </div>
            
            <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); handleAddEvent(); }}>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Nombre del Evento</label>
                  <input 
                    type="text" 
                    required
                    className="w-full p-2.5 bg-stone-50 border border-stone-200 rounded-xl focus:ring-2 focus:ring-amber-500 outline-none" 
                    placeholder="Ej: Feria de la Chonta 2024"
                    value={formData.title}
                    onChange={e => setFormData({...formData, title: e.target.value})}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Fecha</label>
                    <input 
                      type="date" 
                      required
                      className="w-full p-2.5 bg-stone-50 border border-stone-200 rounded-xl focus:ring-2 focus:ring-amber-500 outline-none"
                      value={formData.date}
                      onChange={e => setFormData({...formData, date: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Ubicación</label>
                    <input 
                      type="text" 
                      required
                      className="w-full p-2.5 bg-stone-50 border border-stone-200 rounded-xl focus:ring-2 focus:ring-amber-500 outline-none"
                      placeholder="Ej: Plaza Central"
                      value={formData.location}
                      onChange={e => setFormData({...formData, location: e.target.value})}
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Descripción</label>
                  <textarea 
                    rows={3}
                    className="w-full p-2.5 bg-stone-50 border border-stone-200 rounded-xl focus:ring-2 focus:ring-amber-500 outline-none resize-none" 
                    placeholder="Describe el propósito del evento..."
                    value={formData.description}
                    onChange={e => setFormData({...formData, description: e.target.value})}
                  />
                </div>
                <div className="flex items-center gap-3 p-3 bg-amber-50 rounded-xl border border-amber-100">
                  <input 
                    type="checkbox" 
                    id="featured"
                    className="w-4 h-4 text-amber-500 rounded focus:ring-amber-500"
                    checked={formData.featured}
                    onChange={e => setFormData({...formData, featured: e.target.checked})}
                  />
                  <label htmlFor="featured" className="text-sm font-medium text-amber-900 flex items-center gap-2">
                    <Sparkles size={14} /> Destacar evento en portada
                  </label>
                </div>
              </div>
              
              <div className="pt-6">
                <button 
                  type="submit"
                  className="w-full bg-slate-900 text-white py-3 rounded-xl font-bold text-lg hover:bg-slate-800 transition-colors shadow-lg"
                >
                  Registrar Evento
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default EventsView;
