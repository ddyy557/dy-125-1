import { Plus, Minus, X, Flame } from 'lucide-react';
import { useState } from 'react';
import type { CartItem as CartItemType } from '@/types';
import { useCartStore } from '@/store/useCartStore';

interface CartItemProps {
  item: CartItemType;
}

export default function CartItem({ item }: CartItemProps) {
  const { incrementQuantity, decrementQuantity, removeFromCart } = useCartStore();
  const [isAnimating, setIsAnimating] = useState(false);

  const handleIncrement = () => {
    setIsAnimating(true);
    incrementQuantity(item.id);
    setTimeout(() => setIsAnimating(false), 300);
  };

  const handleDecrement = () => {
    decrementQuantity(item.id);
  };

  const handleRemove = () => {
    removeFromCart(item.id);
  };

  return (
    <div className="group flex items-center gap-3 p-3 rounded-xl bg-bento-cream/50 hover:bg-bento-cream transition-colors duration-200">
      <div className="relative w-14 h-14 rounded-lg overflow-hidden flex-shrink-0 bg-bento-creamLight">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="flex-1 min-w-0">
        <h4 className="font-medium text-bento-ink text-sm truncate">{item.name}</h4>
        <div className="flex items-center gap-2 mt-0.5">
          <span className="text-bento-matcha font-semibold text-sm">¥{item.price}</span>
          <span className="flex items-center gap-0.5 text-xs text-bento-inkLight">
            <Flame className="w-3 h-3 text-bento-salmon" />
            {item.calories}卡
          </span>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={handleDecrement}
          className="w-7 h-7 rounded-full bg-white border border-bento-wood/30 text-bento-inkLight flex items-center justify-center hover:bg-bento-wood/10 hover:text-bento-woodDark transition-colors"
          aria-label="减少数量"
        >
          <Minus className="w-3.5 h-3.5" />
        </button>

        <span
          className={`w-6 text-center font-semibold text-bento-ink transition-transform ${
            isAnimating ? 'scale-125 text-bento-matcha' : ''
          }`}
        >
          {item.quantity}
        </span>

        <button
          onClick={handleIncrement}
          className="w-7 h-7 rounded-full bg-bento-matcha text-white flex items-center justify-center hover:bg-bento-matchaDark transition-colors"
          aria-label="增加数量"
        >
          <Plus className="w-3.5 h-3.5" />
        </button>
      </div>

      <button
        onClick={handleRemove}
        className="w-6 h-6 rounded-full text-bento-inkLight opacity-0 group-hover:opacity-100 hover:bg-bento-salmon/20 hover:text-bento-salmon flex items-center justify-center transition-all"
        aria-label="移除菜品"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}
