
import React, { useState } from 'react';
import { ShoppingBag, Search, User, Menu, ClipboardList, X } from 'lucide-react';
import { useCartStore } from '../store/useCart';

interface NavbarProps {
  onNavigate: (page: string) => void;
  onSearch: (query: string) => void;
}

const Navbar: React.FC<NavbarProps> = ({ onNavigate, onSearch }) => {
  const { setOpen, items } = useCartStore();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const cartCount = items.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <nav className="sticky top-0 z-50 glass-effect border-b border-gray-100 h-20 flex items-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-8">
            <button 
              onClick={() => onNavigate('home')}
              className="text-2xl font-black tracking-tighter text-slate-950 flex items-center gap-3 group"
            >
              <div className="w-9 h-9 bg-slate-950 rounded-lg flex items-center justify-center text-white text-xs transition-transform group-hover:-rotate-3">
                ZB
              </div>
              <span className="hidden sm:inline">zhubajie</span>
            </button>

            <div className="hidden md:flex items-center space-x-8 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">
              <button onClick={() => onNavigate('home')} className="hover:text-slate-950 transition-colors">Catalog</button>
              <button onClick={() => onNavigate('production')} className="hover:text-emerald-500 transition-colors">Production</button>
              <button onClick={() => onNavigate('admin')} className="hover:text-slate-950 transition-colors">Admin</button>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className={`flex items-center transition-all duration-300 ${isSearchOpen ? 'w-48 sm:w-64 opacity-100' : 'w-0 opacity-0 overflow-hidden'}`}>
              <input 
                autoFocus
                type="text"
                placeholder="Find a cut..."
                onChange={(e) => onSearch(e.target.value)}
                className="w-full bg-slate-100 border-none rounded-xl px-4 py-2 text-xs font-bold text-slate-900 focus:ring-1 focus:ring-slate-300 outline-none"
              />
            </div>
            
            <button 
              onClick={() => {
                if(isSearchOpen) onSearch('');
                setIsSearchOpen(!isSearchOpen);
              }}
              className="p-3 text-slate-400 hover:text-slate-950 transition-colors"
            >
              {isSearchOpen ? <X size={20} /> : <Search size={20} />}
            </button>
            
            <button className="p-3 text-slate-400 hover:text-slate-950 transition-colors hidden sm:block">
              <User size={20} />
            </button>
            
            <button 
              onClick={() => setOpen(true)}
              className="p-3 text-slate-400 hover:text-slate-950 relative group transition-colors"
            >
              <ShoppingBag size={20} className="group-hover:scale-110 transition-transform" />
              {cartCount > 0 && (
                <span className="absolute top-2 right-2 bg-emerald-500 text-slate-950 text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-black ring-2 ring-white">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
