
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import ProductCard from './components/ProductCard';
import CartDrawer from './components/CartDrawer';
import SmartAssistant from './components/SmartAssistant';
import AdminDashboard from './components/AdminDashboard';
// Corrected import casing to match the lowercase productplan.tsx to resolve compiler conflicts
import { ProductPlan } from './components/productplan';
import { MOCK_PRODUCTS, CATEGORIES } from './lib/mockData';
import { Product, Variant } from './types';
import { useCartStore } from './store/useCart';
import { ArrowRight, ChevronRight, Filter, ChefHat, Info, MapPin, Thermometer } from 'lucide-react';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedVariant, setSelectedVariant] = useState<Variant | null>(null);
  
  const { addItem } = useCartStore();

  const filteredProducts = MOCK_PRODUCTS.filter(p => {
    const matchesCategory = activeCategory === 'All' || p.category === activeCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  useEffect(() => {
    if (selectedProduct && selectedProduct.variants.length > 0) {
      setSelectedVariant(selectedProduct.variants[0]);
    } else {
      setSelectedVariant(null);
    }
  }, [selectedProduct]);

  const handleAddToCart = () => {
    if (selectedProduct && selectedVariant) {
      addItem(selectedProduct, selectedVariant);
      setSelectedProduct(null); 
    }
  };

  const renderContent = () => {
    if (currentPage === 'admin') return <AdminDashboard />;
    if (currentPage === 'production') return <div className="max-w-7xl mx-auto px-4 py-12"><ProductPlan /></div>;

    return (
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Section */}
        <section className="relative h-[500px] mb-16 rounded-[2.5rem] overflow-hidden group">
          <img 
            src="https://images.unsplash.com/photo-1547050605-2f268cd0e271?auto=format&fit=crop&q=80&w=2070" 
            alt="Heritage Butcher Shop"
            className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-[3000ms]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
          <div className="relative h-full flex flex-col justify-end p-12 text-white max-w-3xl">
            <span className="text-xs font-bold tracking-[0.4em] uppercase text-emerald-400 mb-4 block">Certified Heritage Breed</span>
            <h1 className="text-5xl md:text-7xl font-black tracking-tighter mb-6 leading-[0.9]">
              The Gold Standard <br/>of Thai Pork.
            </h1>
            <p className="text-lg text-slate-300 mb-8 font-medium leading-relaxed max-w-xl">
              Precision-cut heritage stock, delivered fresh from our master butchery to your kitchen.
            </p>
            <div className="flex gap-4">
              <button 
                onClick={() => { setActiveCategory('Butcher\'s Specials'); window.scrollTo({top: 600, behavior: 'smooth'}); }}
                className="bg-emerald-500 text-slate-950 px-8 py-4 rounded-2xl font-black flex items-center gap-3 hover:bg-emerald-400 transition-all shadow-xl shadow-emerald-500/20"
              >
                Shop Specials
                <ArrowRight size={20} />
              </button>
            </div>
          </div>
        </section>

        {/* Filters */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 mb-16">
          <div className="flex items-center gap-3 overflow-x-auto pb-4 scrollbar-hide">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-3 rounded-2xl text-xs font-black uppercase tracking-widest transition-all whitespace-nowrap border-2 ${
                  activeCategory === cat 
                    ? 'bg-slate-950 text-white border-slate-950 shadow-lg' 
                    : 'bg-white text-slate-400 border-slate-100 hover:border-slate-300'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-4">
            <button className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-slate-600 px-5 py-3 rounded-2xl bg-slate-100 hover:bg-slate-200 transition-colors">
              <Filter size={16} />
              Sort By: Featured
            </button>
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-12">
          {filteredProducts.length > 0 ? (
            filteredProducts.map(product => (
              <ProductCard 
                key={product.id} 
                product={product} 
                onClick={(p) => setSelectedProduct(p)}
              />
            ))
          ) : (
            <div className="col-span-full py-20 text-center">
              <p className="text-slate-400 font-bold uppercase tracking-widest">No heritage cuts found matching your search.</p>
            </div>
          )}
        </div>

        {/* Enhanced Product Modal */}
        {selectedProduct && (
          <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-slate-950/90 backdrop-blur-sm" onClick={() => setSelectedProduct(null)} />
            <div className="relative bg-white w-full max-w-5xl rounded-[2.5rem] overflow-hidden flex flex-col md:flex-row shadow-2xl animate-in zoom-in-95 duration-300">
              <button 
                onClick={() => setSelectedProduct(null)}
                className="absolute top-6 right-6 z-10 p-2 bg-slate-100 rounded-full hover:bg-slate-950 hover:text-white transition-all"
              >
                <ChevronRight size={20} className="rotate-180" />
              </button>

              <div className="md:w-1/2 h-80 md:h-auto bg-slate-50 relative">
                <img 
                  src={selectedProduct.images[0]} 
                  alt={selectedProduct.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="md:w-1/2 p-8 md:p-12 overflow-y-auto max-h-[85vh]">
                <div className="flex items-center gap-3 mb-6">
                   <span className="text-[10px] font-black uppercase tracking-[0.3em] text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full">Heritage Stock</span>
                </div>
                
                <h2 className="text-3xl font-black tracking-tight text-slate-900 mb-2">{selectedProduct.name}</h2>
                <div className="flex items-baseline gap-2 mb-8">
                  <span className="text-2xl font-black text-slate-900">฿{selectedProduct.price.toLocaleString()}</span>
                  <span className="text-slate-400 text-xs font-bold uppercase">/ Unit</span>
                </div>
                
                <p className="text-slate-500 text-sm leading-relaxed mb-8 font-medium">
                  {selectedProduct.description}
                </p>

                <div className="grid grid-cols-2 gap-4 mb-10">
                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                    <div className="flex items-center gap-2 mb-1 text-slate-400">
                      <MapPin size={14} />
                      <span className="text-[10px] font-black uppercase tracking-wider">Origin</span>
                    </div>
                    <p className="text-xs font-bold text-slate-900">Korat Heritage Farm</p>
                  </div>
                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                    <div className="flex items-center gap-2 mb-1 text-slate-400">
                      <Thermometer size={14} />
                      <span className="text-[10px] font-black uppercase tracking-wider">Prep</span>
                    </div>
                    <p className="text-xs font-bold text-slate-900">Chill at 4°C</p>
                  </div>
                </div>

                <div className="mb-10">
                  <span className="text-[10px] font-black uppercase tracking-widest text-slate-950 block mb-4">Select Portion</span>
                  <div className="grid grid-cols-2 gap-3">
                    {selectedProduct.variants.map((v, i) => (
                      <button 
                        key={i}
                        onClick={() => setSelectedVariant(v)}
                        className={`px-5 py-3 border-2 rounded-xl text-xs font-black transition-all ${
                          selectedVariant === v 
                            ? 'border-slate-950 bg-slate-950 text-white' 
                            : 'border-slate-100 hover:border-slate-200 text-slate-500'
                        }`}
                      >
                        {v.size} Selection
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex gap-3">
                  <button 
                    onClick={handleAddToCart}
                    className="flex-[2] bg-emerald-500 text-slate-950 py-4 rounded-2xl font-black hover:bg-emerald-400 transition-all active:scale-[0.98] shadow-lg shadow-emerald-500/10"
                  >
                    Add to Bag
                  </button>
                  <button className="flex-1 p-4 border border-slate-200 rounded-2xl text-slate-400 hover:text-slate-950 transition-colors">
                    <Info size={20} className="mx-auto" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    );
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar 
        onNavigate={(page) => setCurrentPage(page)} 
        onSearch={(query) => setSearchQuery(query)}
      />
      {renderContent()}
      <CartDrawer />
      <SmartAssistant />

      <footer className="bg-slate-950 text-white py-20 mt-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="text-2xl font-black tracking-tighter mb-8">zhubajie</div>
          <div className="flex justify-center gap-12 text-[10px] font-black uppercase tracking-[0.3em] text-slate-500 mb-12">
            <button onClick={() => setCurrentPage('home')}>Catalog</button>
            <button onClick={() => setCurrentPage('production')}>Production</button>
            <button onClick={() => setCurrentPage('admin')}>Admin</button>
          </div>
          <p className="text-[10px] text-slate-700 font-bold uppercase tracking-widest">
            © 2024 Zhubajie Heritage Butchery. Bangkok, Thailand.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;
