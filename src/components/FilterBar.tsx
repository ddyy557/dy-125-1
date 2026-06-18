import { Wheat, Beef, Carrot, Coffee, UtensilsCrossed, ArrowUpDown } from 'lucide-react';
import type { SortOrder } from '@/types';
import { useCartStore } from '@/store/useCartStore';
import { categories } from '@/data/dishes';

const iconMap: Record<string, typeof Wheat> = {
  all: UtensilsCrossed,
  staple: Wheat,
  meat: Beef,
  vegetable: Carrot,
  drink: Coffee,
};

export default function FilterBar() {
  const { selectedCategory, sortOrder, setCategory, setSortOrder } = useCartStore();

  const toggleSort = () => {
    if (sortOrder === 'default') {
      setSortOrder('price-asc');
    } else if (sortOrder === 'price-asc') {
      setSortOrder('price-desc');
    } else {
      setSortOrder('default');
    }
  };

  const sortLabel = {
    default: '默认排序',
    'price-asc': '价格从低到高',
    'price-desc': '价格从高到低',
  };

  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => {
          const Icon = iconMap[cat.key];
          const isActive = selectedCategory === cat.key;
          return (
            <button
              key={cat.key}
              onClick={() => setCategory(cat.key)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                isActive
                  ? 'bg-bento-matcha text-white shadow-md scale-105'
                  : 'bg-white text-bento-inkLight hover:bg-bento-matcha/10 hover:text-bento-matcha'
              }`}
            >
              <Icon className="w-4 h-4" />
              {cat.name}
            </button>
          );
        })}
      </div>

      <button
        onClick={toggleSort}
        className="flex items-center gap-2 px-4 py-2 rounded-full bg-white text-bento-ink text-sm font-medium shadow-bento hover:shadow-bentoHover transition-all duration-300 hover:scale-105"
      >
        <ArrowUpDown className="w-4 h-4" />
        {sortLabel[sortOrder]}
      </button>
    </div>
  );
}
