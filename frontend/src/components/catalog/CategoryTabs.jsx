import { LayoutGrid } from 'lucide-react';
import { CATEGORIES } from '../../config/constants.js';
import CategoryIcon from '../common/CategoryIcon.jsx';

export default function CategoryTabs({ selectedCategory, onSelectCategory }) {
  return (
    <div className="w-full overflow-x-auto no-scrollbar pb-1">
      <div
        role="tablist"
        aria-label="Categorías de servicios turísticos"
        className="inline-flex sm:flex sm:flex-wrap items-center gap-2 min-w-max sm:min-w-0"
      >
        <button
          type="button"
          role="tab"
          aria-selected={!selectedCategory}
          onClick={() => onSelectCategory('')}
          className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition-all whitespace-nowrap ${
            !selectedCategory
              ? 'bg-brand-900 text-white border-brand-900 shadow-sm'
              : 'bg-white text-slate-700 border-slate-200 hover:border-brand-600 hover:text-brand-900'
          }`}
        >
          <LayoutGrid className="w-4 h-4" />
          <span>Todos</span>
        </button>

        {CATEGORIES.map((category) => {
          const isActive = selectedCategory === category.value;
          return (
            <button
              key={category.value}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onSelectCategory(category.value)}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition-all whitespace-nowrap ${
                isActive
                  ? 'bg-brand-600 text-white border-brand-600 shadow-sm'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-brand-600 hover:text-brand-900'
              }`}
            >
              <CategoryIcon category={category.value} className="w-4 h-4" />
              <span>{category.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
