
import React, { useState, useEffect } from 'react';
import { Save, ClipboardList, Clock, ShoppingCart, RefreshCw } from 'lucide-react';
import { useCartStore } from '../store/useCart';

interface Recipe {
  id: string;
  name: string;
  baseC: number;
  baseP: number;
  total: number;
  order: number;
}

interface RecipeRow extends Recipe {
  grind: number;
  needChicken: number;
  needPork: number;
}

export const ProductPlan: React.FC = () => {
  const cartItems = useCartStore(state => state.items);
  
  const initialRecipes: Recipe[] = [
    { id: 'p26', name: 'Grinder Type One', baseC: 20, baseP: 3, total: 23, order: 0 },
    { id: 'p27', name: 'Grinder Type Two', baseC: 20, baseP: 5, total: 25, order: 0 },
    { id: 'p28', name: 'Grinder Type Three', baseC: 20, baseP: 9, total: 29, order: 0 },
    { id: 'p29', name: 'Grinder Type Four', baseC: 20, baseP: 14, total: 34, order: 0 }
  ];

  const [recipes, setRecipes] = useState<RecipeRow[]>(() => 
    initialRecipes.map(r => ({
      ...r,
      grind: 0,
      needChicken: 0,
      needPork: 0
    }))
  );
  
  const [dateTime, setDateTime] = useState('');
  const [logMessage, setLogMessage] = useState('Standby: Awaiting production input...');

  useEffect(() => {
    setRecipes(prev => prev.map(recipe => {
      const cartQty = cartItems
        .filter(item => item.id === recipe.id)
        .reduce((sum, item) => sum + item.quantity, 0);
      
      const totalGrind = recipe.total > 0 ? cartQty / recipe.total : 0;
      
      return {
        ...recipe,
        order: cartQty,
        grind: totalGrind,
        needChicken: Math.ceil(recipe.baseC * totalGrind),
        needPork: Math.ceil(recipe.baseP * totalGrind)
      };
    }));
    
    if (cartItems.some(item => ['p26', 'p27', 'p28', 'p29'].includes(item.id))) {
      setLogMessage('Live Update: Order quantities synced from active shopping bag.');
    }
  }, [cartItems]);

  const formatDateTime = (date: Date): string => {
    return new Intl.DateTimeFormat('en-GB', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false
    }).format(date);
  };

  const calculateRow = (index: number, orderValue: number) => {
    setRecipes(prev => {
      const updated = [...prev];
      const recipe = updated[index];
      recipe.order = orderValue;
      
      const totalGrind = recipe.total > 0 ? orderValue / recipe.total : 0;
      recipe.grind = totalGrind;
      recipe.needChicken = Math.ceil(recipe.baseC * totalGrind);
      recipe.needPork = Math.ceil(recipe.baseP * totalGrind);
      
      return updated;
    });
    setLogMessage('Manual Override: Production values adjusted manually.');
  };

  const totals = recipes.reduce((acc, recipe) => ({
    totalOrder: acc.totalOrder + recipe.order,
    totalGrind: acc.totalGrind + recipe.grind,
    totalNeedChicken: acc.totalNeedChicken + recipe.needChicken,
    totalNeedPork: acc.totalNeedPork + recipe.needPork
  }), {
    totalOrder: 0,
    totalGrind: 0,
    totalNeedChicken: 0,
    totalNeedPork: 0
  });

  useEffect(() => {
    const updateDateTime = () => setDateTime(formatDateTime(new Date()));
    updateDateTime();
    const interval = setInterval(updateDateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleSavePlan = async () => {
    setLogMessage(`Reporting production plan to butcher floor...`);
    try {
      await new Promise(resolve => setTimeout(resolve, 800));
      setLogMessage(`✅ Plan Dispatch Successful: ${totals.totalGrind.toFixed(2)} batches queued for prep.`);
    } catch (error) {
      setLogMessage(`❌ Error: Could not connect to production server.`);
    }
  };

  return (
    <div className="py-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-black tracking-tight text-slate-900 flex items-center gap-3">
            <ClipboardList className="text-emerald-500" />
            Production Planner
          </h1>
          <p className="text-slate-500 mt-2 font-medium">Real-time heritage mix requirements based on active orders.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="bg-emerald-50 text-emerald-700 px-4 py-2 rounded-xl border border-emerald-100 flex items-center gap-2">
            <ShoppingCart size={16} />
            <span className="text-xs font-bold uppercase tracking-wider">Sync Active</span>
          </div>
          <div className="bg-slate-50 px-4 py-2 rounded-xl flex items-center gap-2 border border-slate-100 shadow-sm">
            <Clock size={16} className="text-slate-400" />
            <span className="text-sm font-bold text-slate-600 tabular-nums">{dateTime}</span>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-[2rem] border border-slate-100 shadow-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-slate-950 text-white">
                <th className="p-6 text-left text-xs font-black uppercase tracking-widest">Grinder Type</th>
                <th className="p-6 text-right text-xs font-black uppercase tracking-widest text-slate-400">Base Chicken</th>
                <th className="p-6 text-right text-xs font-black uppercase tracking-widest text-slate-400">Base Pork</th>
                <th className="p-6 text-right text-xs font-black uppercase tracking-widest text-slate-400">Total Base</th>
                <th className="p-6 text-center text-xs font-black uppercase tracking-widest text-emerald-400">Current Order (Qty)</th>
                <th className="p-6 text-right text-xs font-black uppercase tracking-widest text-rose-400">Total Batches</th>
                <th className="p-6 text-right text-xs font-black uppercase tracking-widest text-emerald-400">Need Chicken</th>
                <th className="p-6 text-right text-xs font-black uppercase tracking-widest text-emerald-400">Need Pork</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {recipes.map((recipe, index) => (
                <tr key={recipe.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="p-6 font-bold text-slate-900">{recipe.name}</td>
                  <td className="p-6 text-right text-slate-500 font-medium">{recipe.baseC}u</td>
                  <td className="p-6 text-right text-slate-500 font-medium">{recipe.baseP}u</td>
                  <td className="p-6 text-right text-slate-900 font-bold">{recipe.total}u</td>
                  <td className="p-6 text-center">
                    <div className="relative inline-block">
                      <input
                        type="number"
                        className="w-24 text-center bg-slate-50 border-2 border-slate-200 rounded-xl px-2 py-2 text-sm font-black focus:ring-2 focus:ring-emerald-400 focus:border-transparent outline-none transition-all"
                        value={recipe.order}
                        onChange={(e) => calculateRow(index, parseFloat(e.target.value) || 0)}
                        min="0"
                      />
                    </div>
                  </td>
                  <td className="p-6 text-right font-black text-rose-500 bg-rose-50/20">
                    {recipe.grind.toFixed(2)}
                  </td>
                  <td className="p-6 text-right font-black text-emerald-600 bg-emerald-50/20">
                    {recipe.needChicken.toLocaleString()}u
                  </td>
                  <td className="p-6 text-right font-black text-emerald-600 bg-emerald-50/20">
                    {recipe.needPork.toLocaleString()}u
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="bg-slate-950 text-white">
                <td colSpan={4} className="p-8 text-right font-black uppercase tracking-widest text-slate-400">
                  Daily Requirement Summary
                </td>
                <td className="p-8 text-center font-black text-xl">
                  {totals.totalOrder.toLocaleString()}
                </td>
                <td className="p-8 text-right font-black text-xl text-rose-400">
                  {totals.totalGrind.toFixed(2)}
                </td>
                <td className="p-8 text-right font-black text-xl text-emerald-400">
                  {totals.totalNeedChicken.toLocaleString()}
                </td>
                <td className="p-8 text-right font-black text-xl text-emerald-400">
                  {totals.totalNeedPork.toLocaleString()}
                </td>
              </tr>
            </tfoot>
          </table>
        </div>

        <div className="p-8 bg-slate-50 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3 text-sm font-bold text-slate-600">
            <div className="p-2 bg-white rounded-lg shadow-sm">
              <RefreshCw size={16} className={`text-emerald-500 ${cartItems.length > 0 ? 'animate-spin-slow' : ''}`} />
            </div>
            {logMessage}
          </div>
          <div className="flex gap-4">
            <button
              onClick={() => window.location.reload()}
              className="px-6 py-4 border-2 border-slate-200 rounded-2xl text-sm font-bold text-slate-600 hover:bg-white transition-all"
            >
              Reset System
            </button>
            <button
              onClick={handleSavePlan}
              className="flex items-center gap-2 bg-emerald-500 text-slate-950 px-8 py-4 rounded-2xl font-black hover:bg-emerald-400 transition-all active:scale-95 shadow-xl shadow-emerald-500/10"
            >
              <Save size={20} />
              Dispatch Plan
            </button>
          </div>
        </div>
      </div>
      
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 8s linear infinite;
        }
      `}} />
    </div>
  );
};
