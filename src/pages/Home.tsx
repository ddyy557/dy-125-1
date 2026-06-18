import { useEffect, useState } from 'react';
import { Utensils, RefreshCw } from 'lucide-react';
import { useCartStore } from '@/store/useCartStore';
import BentoBox from '@/components/BentoBox';
import FilterBar from '@/components/FilterBar';
import DishCard from '@/components/DishCard';
import CartSidebar from '@/components/CartSidebar';

export default function Home() {
  const { getFilteredDishes, clearCart } = useCartStore();
  const [showBento, setShowBento] = useState(true);
  const [bentoOpening, setBentoOpening] = useState(false);
  const [showDishes, setShowDishes] = useState(false);
  const filteredDishes = getFilteredDishes();

  useEffect(() => {
    const startTimer = setTimeout(() => {
      setBentoOpening(true);
    }, 600);

    const finishTimer = setTimeout(() => {
      setShowBento(false);
      requestAnimationFrame(() => {
        setShowDishes(true);
      });
    }, 1800);

    return () => {
      clearTimeout(startTimer);
      clearTimeout(finishTimer);
    };
  }, []);

  const handleReset = () => {
    clearCart();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-bento-cream via-bento-creamLight to-bento-cream">
      {showBento && <BentoBox isOpening={bentoOpening} />}

      <header className="sticky top-0 z-30 bg-bento-cream/80 backdrop-blur-md border-b border-bento-wood/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-bento-matcha to-bento-matchaDark flex items-center justify-center shadow-md">
                <Utensils className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="font-display font-bold text-xl text-bento-ink">
                  今日便当
                </h1>
                <p className="text-xs text-bento-inkLight">
                  选一份合心意的午餐吧
                </p>
              </div>
            </div>

            <button
              onClick={handleReset}
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-white text-bento-inkLight text-sm hover:text-bento-matcha hover:bg-bento-matcha/10 shadow-sm transition-all duration-300"
            >
              <RefreshCw className="w-4 h-4" />
              重新搭配
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 lg:py-8">
        <div className="flex gap-6 lg:gap-8">
          <div className="flex-1 min-w-0">
            <FilterBar />

            {filteredDishes.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-bento-inkLight">这个分类下还没有菜品~</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
                {filteredDishes.map((dish, index) => (
                  <DishCard
                    key={dish.id}
                    dish={dish}
                    index={index}
                    isVisible={showDishes}
                  />
                ))}
              </div>
            )}
          </div>

          <aside className="hidden lg:block w-80 xl:w-96 flex-shrink-0">
            <div className="sticky top-24 h-[calc(100vh-7rem)]">
              <CartSidebar />
            </div>
          </aside>
        </div>
      </main>

      <footer className="mt-12 pb-8 text-center">
        <p className="text-bento-inkLight text-sm">
          🍱 用心搭配每一餐，好好吃饭好好生活
        </p>
      </footer>
    </div>
  );
}
