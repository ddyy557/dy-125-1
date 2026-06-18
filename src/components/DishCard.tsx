import { Plus, Flame } from 'lucide-react';
import { useState } from 'react';
import type { Dish } from '@/types';
import { useCartStore } from '@/store/useCartStore';

interface DishCardProps {
  dish: Dish;
  index: number;
  isVisible: boolean;
}

export default function DishCard({ dish, index, isVisible }: DishCardProps) {
  const { addToCart, cart } = useCartStore();
  const [isAdding, setIsAdding] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  const cartItem = cart.find((item) => item.id === dish.id);
  const quantity = cartItem?.quantity || 0;

  const handleAdd = () => {
    setIsAdding(true);
    addToCart(dish);
    setTimeout(() => setIsAdding(false), 400);
  };

  const delay = (index % 12) * 0.05;

  const categoryColors: Record<string, string> = {
    staple: 'bg-bento-wood/20 text-bento-woodDark',
    meat: 'bg-bento-salmon/20 text-bento-salmon',
    vegetable: 'bg-bento-matcha/20 text-bento-matchaDark',
    drink: 'bg-bento-sky/30 text-bento-sky',
  };

  const categoryNames: Record<string, string> = {
    staple: '主食',
    meat: '荤菜',
    vegetable: '素菜',
    drink: '饮品',
  };

  return (
    <div
      className={`group relative bg-white rounded-2xl shadow-bento overflow-hidden transition-all duration-500 ease-out hover:shadow-bentoHover hover:-translate-y-1 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
      }`}
      style={{ transitionDelay: `${delay}s` }}
    >
      <div className="relative h-40 overflow-hidden">
        {!imageLoaded && (
          <div className="absolute inset-0 bg-bento-cream animate-pulse" />
        )}
        <img
          src={dish.image}
          alt={dish.name}
          className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 ${
            imageLoaded ? 'opacity-100' : 'opacity-0'
          }`}
          onLoad={() => setImageLoaded(true)}
        />
        <div className="absolute top-3 left-3">
          <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${categoryColors[dish.category]}`}>
            {categoryNames[dish.category]}
          </span>
        </div>
        {quantity > 0 && (
          <div className="absolute top-3 right-3 w-7 h-7 bg-bento-matcha text-white rounded-full flex items-center justify-center text-sm font-bold shadow-lg animate-bounce-soft">
            {quantity}
          </div>
        )}
      </div>

      <div className="p-4">
        <h3 className="font-display font-semibold text-bento-ink text-lg mb-1 truncate">
          {dish.name}
        </h3>
        {dish.description && (
          <p className="text-bento-inkLight text-sm mb-3 line-clamp-1">{dish.description}</p>
        )}

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-bento-matcha font-bold text-xl">
              ¥{dish.price}
            </span>
            <span className="flex items-center gap-1 text-xs text-bento-inkLight">
              <Flame className="w-3.5 h-3.5 text-bento-salmon" />
              {dish.calories} 卡
            </span>
          </div>

          <button
            onClick={handleAdd}
            className={`w-10 h-10 rounded-full bg-bento-matcha text-white flex items-center justify-center shadow-md transition-all duration-200 hover:bg-bento-matchaDark hover:scale-110 active:scale-95 ${
              isAdding ? 'animate-bounce-soft' : ''
            }`}
            aria-label={`添加${dish.name}`}
          >
            <Plus className="w-5 h-5" strokeWidth={2.5} />
          </button>
        </div>
      </div>
    </div>
  );
}
