
import React from 'react';
import { X, Minus, Plus, ShoppingBag, ArrowRight, Truck } from 'lucide-react';
import { useCartStore } from '../store/useCart';

const CartDrawer: React.FC = () => {
  const { items, isOpen, setOpen, updateQuantity, removeItem, getTotal } = useCartStore();

  if (!isOpen) return null;

  const subtotal = getTotal();
  const deliveryFee = subtotal > 1000 ? 0 : 80;

  return (
    <div className="fixed inset-0 z-[130] overflow-hidden">
      <div className="absolute inset-0 bg-slate-950/60 backdrop-blur-md transition-opacity animate-in fade-in" onClick={() => setOpen(false)} />
      
      <div className="fixed inset-y-0 right-0 flex max-w-full pl-10">
        <div className="w-screen max-w-md transform transition-all duration-500 ease-in-out bg-white shadow-2xl animate-in slide-in-from-right">
          <div className="flex h-full flex-col bg-white">
            <div className="flex-1 overflow-y-auto px-6 py-8">
              <div className="flex items-start justify-between mb-10">
                <div>
                  <h2 className="text-xl font-black text-slate-900 flex items-center gap-3">
                    <ShoppingBag size={24} className="text-emerald-500" />
                    Butcher's Bag
                  </h2>
                  <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mt-1">Heritage Selection</p>
                </div>
                <button onClick={() => setOpen(false)} className="p-2 text-slate-400 hover:bg-slate-50 rounded-full transition-colors">
                  <X size={24} />
                </button>
              </div>

              <div className="mt-8">
                {items.length === 0 ? (
                  <div className="text-center py-20">
                    <div className="w-20 h-20 bg-slate-50 rounded-[2rem] flex items-center justify-center mx-auto mb-6 text-slate-200">
                      <ShoppingBag size={32} />
                    </div>
                    <p className="text-slate-400 text-xs font-black uppercase tracking-widest">Your bag is empty.</p>
                  </div>
                ) : (
                  <ul className="space-y-8">
                    {items.map((item) => {
                      const variantKey = `${item.selectedVariant.size || ''}-${item.selectedVariant.color || ''}`;
                      return (
                        <li key={`${item.id}-${variantKey}`} className="flex group">
                          <div className="h-24 w-24 flex-shrink-0 overflow-hidden rounded-2xl bg-slate-50 border border-slate-100">
                            <img src={item.images[0]} className="h-full w-full object-cover grayscale group-hover:grayscale-0 transition-all" />
                          </div>
                          <div className="ml-5 flex flex-1 flex-col justify-center">
                            <div className="flex justify-between text-sm font-black text-slate-900">
                              <h3>{item.name}</h3>
                              <p>฿{(item.price * item.quantity).toLocaleString()}</p>
                            </div>
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">
                              {item.selectedVariant.size} Selection
                            </p>
                            
                            <div className="flex items-center justify-between mt-4">
                              <div className="flex items-center bg-slate-100 rounded-lg p-1">
                                <button 
                                  onClick={() => updateQuantity(item.id, variantKey, item.quantity - 1)}
                                  className="p-1 hover:bg-white rounded transition-colors text-slate-500"
                                >
                                  <Minus size={12} />
                                </button>
                                <span className="px-3 text-xs font-black text-slate-900">{item.quantity}</span>
                                <button 
                                  onClick={() => updateQuantity(item.id, variantKey, item.quantity + 1)}
                                  className="p-1 hover:bg-white rounded transition-colors text-slate-500"
                                >
                                  <Plus size={12} />
                                </button>
                              </div>
                              <button 
                                onClick={() => removeItem(item.id, variantKey)}
                                className="text-[10px] font-black uppercase tracking-widest text-slate-300 hover:text-rose-500 transition-colors"
                              >
                                Remove
                              </button>
                            </div>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            </div>

            {items.length > 0 && (
              <div className="border-t border-slate-100 p-8 bg-slate-50">
                <div className="space-y-4 mb-8">
                  <div className="flex justify-between text-xs font-bold text-slate-500 uppercase tracking-widest">
                    <p>Subtotal</p>
                    <p>฿{subtotal.toLocaleString()}</p>
                  </div>
                  <div className="flex justify-between text-xs font-bold text-slate-500 uppercase tracking-widest">
                    <div className="flex items-center gap-2">
                      <p>Delivery</p>
                      <Truck size={12} className="text-emerald-500" />
                    </div>
                    <p>{deliveryFee === 0 ? 'FREE' : `฿${deliveryFee}`}</p>
                  </div>
                  <div className="pt-4 border-t border-slate-200 flex justify-between text-xl font-black text-slate-900">
                    <p>Total</p>
                    <p>฿{(subtotal + deliveryFee).toLocaleString()}</p>
                  </div>
                </div>

                <div className="bg-emerald-500/10 p-4 rounded-2xl border border-emerald-500/20 mb-8">
                   <p className="text-[10px] font-black text-emerald-700 uppercase tracking-widest text-center">
                     Butcher's Quality Guarantee • Cold-Chain Delivery
                   </p>
                </div>

                <button className="flex w-full items-center justify-center gap-3 rounded-2xl bg-slate-950 px-8 py-5 text-sm font-black text-white shadow-2xl hover:bg-slate-800 transition-all active:scale-[0.98]">
                  Complete Butcher's Checkout
                  <ArrowRight size={18} />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartDrawer;
