import { ShoppingBasket, Flame, Trash2, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { useCartStore } from '@/store/useCartStore';
import { calorieLimit } from '@/data/dishes';
import CartItem from './CartItem';
import CalorieAlert from './CalorieAlert';

export default function CartSidebar() {
  const { cart, getTotalPrice, getTotalCalories, getTotalItems, clearCart } = useCartStore();
  const [showAlert, setShowAlert] = useState(true);
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  const totalPrice = getTotalPrice();
  const totalCalories = getTotalCalories();
  const totalItems = getTotalItems();
  const isOverCalorie = totalCalories > calorieLimit;

  const handleCheckout = () => {
    setIsCheckingOut(true);
    setTimeout(() => {
      setIsCheckingOut(false);
    }, 1500);
  };

  return (
    <div className="flex flex-col h-full bg-white rounded-3xl shadow-bento overflow-hidden">
      <div className="p-5 border-b border-bento-cream">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-bento-matcha/10 flex items-center justify-center">
              <ShoppingBasket className="w-5 h-5 text-bento-matcha" />
            </div>
            <div>
              <h2 className="font-display font-semibold text-bento-ink text-lg">
                今日便当
              </h2>
              <p className="text-xs text-bento-inkLight">
                已选 {totalItems} 样菜品
              </p>
            </div>
          </div>
          {cart.length > 0 && (
            <button
              onClick={clearCart}
              className="p-2 rounded-lg text-bento-inkLight hover:bg-bento-salmon/10 hover:text-bento-salmon transition-colors"
              title="清空购物车"
              aria-label="清空购物车"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {cart.length > 0 && (
        <div className="px-5 pt-4">
          {isOverCalorie && showAlert && (
            <CalorieAlert
              currentCalories={totalCalories}
              limit={calorieLimit}
              onClose={() => setShowAlert(false)}
            />
          )}
        </div>
      )}

      <div className="flex-1 overflow-y-auto scrollbar-thin p-5">
        {cart.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center py-12">
            <div className="w-20 h-20 rounded-full bg-bento-cream flex items-center justify-center mb-4">
              <ShoppingBasket className="w-10 h-10 text-bento-wood/50" />
            </div>
            <p className="text-bento-ink font-medium mb-1">便当盒还是空的</p>
            <p className="text-bento-inkLight text-sm">
              选几样喜欢的菜品吧~
            </p>
          </div>
        ) : (
          <div className="space-y-2">
            {cart.map((item) => (
              <CartItem key={item.id} item={item} />
            ))}
          </div>
        )}
      </div>

      <div className="p-5 border-t border-bento-cream bg-bento-creamLight/30">
        <div className="space-y-3 mb-5">
          <div className="flex items-center justify-between text-sm">
            <span className="text-bento-inkLight flex items-center gap-1.5">
              <Flame className="w-4 h-4 text-bento-salmon" />
              热量估算
            </span>
            <span className={`font-semibold ${isOverCalorie ? 'text-bento-salmon' : 'text-bento-ink'}`}>
              {totalCalories} / {calorieLimit} 卡
            </span>
          </div>

          <div className="h-2 bg-bento-cream rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                isOverCalorie
                  ? 'bg-gradient-to-r from-bento-salmon to-bento-salmonLight'
                  : 'bg-gradient-to-r from-bento-matcha to-bento-matchaLight'
              }`}
              style={{ width: `${Math.min((totalCalories / calorieLimit) * 100, 100)}%` }}
            />
          </div>

          <div className="flex items-center justify-between pt-2">
            <span className="text-bento-inkLight">合计</span>
            <div className="text-right">
              <span className="text-2xl font-bold text-bento-matcha">¥{totalPrice}</span>
            </div>
          </div>
        </div>

        <button
          onClick={handleCheckout}
          disabled={cart.length === 0 || isCheckingOut}
          className={`w-full py-3.5 rounded-2xl font-semibold text-white transition-all duration-300 ${
            cart.length === 0
              ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
              : isCheckingOut
              ? 'bg-bento-matchaDark animate-pulse-soft'
              : 'bg-gradient-to-r from-bento-matcha to-bento-matchaLight hover:from-bento-matchaDark hover:to-bento-matcha hover:shadow-lg hover:scale-[1.02] active:scale-[0.98]'
          }`}
        >
          {isCheckingOut ? (
            <span className="flex items-center justify-center gap-2">
              <Sparkles className="w-5 h-5 animate-spin" />
              正在搭配...
            </span>
          ) : (
            '完成搭配'
          )}
        </button>

        <p className="text-center text-xs text-bento-inkLight mt-3">
          仅供模拟搭配，无需真的下单哦
        </p>
      </div>
    </div>
  );
}
