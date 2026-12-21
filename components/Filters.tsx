'use client';

import { FilterState, CategoryType, PricingType } from '@/types';
import { Filter, X } from 'lucide-react';
import { useI18n } from '@/lib/i18n';

interface FiltersProps {
  filters: FilterState;
  onFilterChange: (filters: FilterState) => void;
  totalResults: number;
}

const categories: (CategoryType | 'All')[] = [
  'All',
  'Writing',
  'Image Generation',
  'Video Creation',
  'Coding',
  'Audio',
  'Research',
];

const pricingOptions: (PricingType | 'All')[] = [
  'All',
  'Freemium',
  'Paid',
];

/**
 * Filters Component - Filter tools by category, pricing, rating, trending
 */
export default function Filters({ filters, onFilterChange, totalResults }: FiltersProps) {
  const { t } = useI18n();
  const handleCategoryChange = (category: CategoryType | 'All') => {
    onFilterChange({ ...filters, category });
  };

  const handlePricingChange = (pricing: PricingType | 'All') => {
    onFilterChange({ ...filters, pricing });
  };

  const handleTrendingToggle = () => {
    onFilterChange({ ...filters, showTrending: !filters.showTrending });
  };

  const resetFilters = () => {
    onFilterChange({
      category: 'All',
      pricing: 'All',
      showTrending: false,
      searchQuery: '',
    });
  };

  const hasActiveFilters = 
    filters.category !== 'All' || 
    filters.pricing !== 'All' || 
    filters.showTrending;

  return (
    <div className="glass rounded-2xl p-6 mb-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <Filter className="w-5 h-5 text-a1" />
          <h3 className="text-lg font-semibold text-fg">{t('filters.title')}</h3>
          <span className="text-sm text-fg/60">
            ({totalResults === 1 ? t('filters.countOne') : t('filters.countMany', { n: totalResults })})
          </span>
        </div>
        
        {hasActiveFilters && (
          <button
            onClick={resetFilters}
            className="flex items-center gap-2 text-sm text-fg/60 hover:text-fg transition-colors"
          >
            <X className="w-4 h-4" />
            {t('filters.reset')}
          </button>
        )}
      </div>

      {/* Filter Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Category Filter */}
        <div>
          <label className="block text-sm font-medium text-fg/80 mb-2">
            {t('filters.category')}
          </label>
          <select
            value={filters.category}
            onChange={(e) => handleCategoryChange(e.target.value as CategoryType | 'All')}
            className="w-full bg-fg/5 border border-fg/10 rounded-xl px-4 py-2.5 text-fg text-sm focus:border-a1 transition-colors"
          >
            {categories.map((category) => (
              <option key={category} value={category}>
                {category === 'All' ? t('filters.all') : t(`category.${category}`)}
              </option>
            ))}
          </select>
        </div>

        {/* Pricing Filter */}
        <div>
          <label className="block text-sm font-medium text-fg/80 mb-2">
            {t('filters.pricing')}
          </label>
          <select
            value={filters.pricing}
            onChange={(e) => handlePricingChange(e.target.value as PricingType | 'All')}
            className="w-full bg-fg/5 border border-fg/10 rounded-xl px-4 py-2.5 text-fg text-sm focus:border-a1 transition-colors"
          >
            {pricingOptions.map((pricing) => (
              <option key={pricing} value={pricing}>
                {pricing === 'All' ? t('filters.all') : t(`pricing.${pricing}`)}
              </option>
            ))}
          </select>
        </div>

        {/* Trending Toggle */}
        <div>
          <label className="block text-sm font-medium text-fg/80 mb-2">
            {t('filters.showOnly')}
          </label>
          <button
            onClick={handleTrendingToggle}
            className={`w-full px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 ${
              filters.showTrending
                ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-lg shadow-orange-500/30'
                : 'bg-fg/5 border border-fg/10 text-fg/80 hover:bg-fg/5'
            }`}
          >
            {filters.showTrending ? t('filters.popularOnly') : t('filters.allTools')}
          </button>
        </div>
      </div>
    </div>
  );
}
