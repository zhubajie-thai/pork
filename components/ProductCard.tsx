
import React from 'react';
import { Plus } from 'lucide-react';
import { Product } from '../types';
import { useCartStore } from '../store/useCart';

interface ProductCardProps {
  product: Product;
  onClick: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onClick }) => {
  const { addItem } = useCartStore();

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    addItem(product, product.variants[0]);
  };

  return (
    <div 
      onClick={() => onClick(product)}
      className="group relative cursor-pointer"
    >
      <div className="aspect-[4/5] w-full overflow-hidden rounded-2xl bg-gray-100">
        <img
          src={product.images[0]}
          alt={product.name}
          className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity translate-y-2 group-hover:translate-y-0 duration-300">
          <button 
            onClick={handleQuickAdd}
            className="w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-black hover:text-white transition-all duration-300"
          >
            <Plus size={18} />
          </button>
        </div>
      </div>
      <div className="mt-4 flex justify-between">
        <div>
          <h3 className="text-sm font-bold text-slate-900 group-hover:text-emerald-600 transition-colors">
            {product.name}
          </h3>
          <p className="mt-1 text-xs font-bold uppercase tracking-widest text-slate-400">{product.category}</p>
        </div>
        <p className="text-sm font-black text-slate-900">
          ฿{product.price.toLocaleString()}
        </p>
      </div>
    </div>
  );
};

export default ProductCard;
