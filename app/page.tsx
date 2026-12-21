'use client';

import { useState, useEffect } from 'react';
import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import Filters from '@/components/Filters';
import Recommendations from '@/components/Recommendations';
import Categories from '@/components/Categories';
import Footer from '@/components/Footer';
import Page from '@/components/Page';
import PageDots from '@/components/PageDots';
import { aiTools } from '@/data/tools';
import { getRecommendedTools, filterTools, getTrendingTools } from '@/lib/utils';
import { FilterState, CategoryType, AITool } from '@/types';
import { useI18n } from '@/lib/i18n';
import { Bookmark, Clock, Scale, Bell } from 'lucide-react';

/**
 * Home Page - Main application page
 * Combines all components and manages state
 */
export default function Home() {
  const { t } = useI18n();
  // State management
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState<FilterState>({
    category: 'All',
    pricing: 'All',
    showTrending: false,
    searchQuery: '',
  });
  const [displayedTools, setDisplayedTools] = useState<AITool[]>([]);
  const [showRecommendations, setShowRecommendations] = useState(true);

  // Update displayed tools when filters or search changes
  useEffect(() => {
    if (searchQuery) {
      // Show search results
      const recommended = getRecommendedTools(searchQuery, aiTools, 50);
      const filtered = filterTools(recommended, filters);
      setDisplayedTools(filtered);
      setShowRecommendations(true);
    } else if (
      filters.category !== 'All' ||
      filters.pricing !== 'All' ||
      filters.showTrending
    ) {
      // Show filtered results
      const filtered = filterTools(aiTools, filters);
      setDisplayedTools(filtered);
      setShowRecommendations(true);
    } else {
      // Show trending by default
      const trending = getTrendingTools(aiTools, 6);
      setDisplayedTools(trending);
      setShowRecommendations(true);
    }
  }, [searchQuery, filters]);

  // Handle search from Hero component
  const handleSearch = (query: string) => {
    setSearchQuery(query);
    setFilters({
      ...filters,
      searchQuery: query,
    });
    
    // Scroll to results
    setTimeout(() => {
      const element = document.getElementById('results');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 100);
  };

  // Handle category click from Categories component
  const handleCategoryClick = (category: CategoryType) => {
    setSearchQuery('');
    setFilters({
      ...filters,
      category,
      searchQuery: '',
    });
    setShowRecommendations(true);
    
    // Scroll to results
    setTimeout(() => {
      const element = document.getElementById('results');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 100);
  };

  // Handle filter changes
  const handleFilterChange = (newFilters: FilterState) => {
    setFilters(newFilters);
    if (newFilters.searchQuery !== searchQuery) {
      setSearchQuery(newFilters.searchQuery);
    }
  };

  return (
    <main className="min-h-screen">
      {/* Navigation */}
      <Navigation />
      <PageDots
        pages={[
          { id: 'top', label: t('nav.explore') },
          { id: 'results', label: t('page.results') },
          { id: 'categories', label: t('nav.categories') },
          { id: 'trending', label: t('nav.popular') },
          { id: 'soon', label: t('nav.soon') },
        ]}
      />

      {/* Hero Section */}
      <Page id="top" first>
        <Hero onSearch={handleSearch} initialQuery={searchQuery} />
      </Page>

      {/* Results Section */}
      {showRecommendations && (
        <Page id="results">
          {/* Filters */}
          <div className="max-w-7xl mx-auto px-4">
            <Filters
              filters={filters}
              onFilterChange={handleFilterChange}
              totalResults={displayedTools.length}
            />
          </div>

          {/* Recommendations */}
          <Recommendations
            tools={displayedTools}
            query={searchQuery}
            showTrending={filters.showTrending && !searchQuery}
          />
        </Page>
      )}

      {/* Categories Section */}
      <Page id="categories">
        <Categories onCategoryClick={handleCategoryClick} />
      </Page>

      {/* Trending Section */}
      <Page id="trending">
        <Recommendations
          tools={getTrendingTools(aiTools, 6)}
          title={t('page.popularNow')}
          subtitle={t('page.popularNowSub')}
          showTrending={true}
        />
      </Page>

      {/* Features Section - Structure for future */}
      <Page id="soon" className="!justify-between">
        <div className="max-w-7xl mx-auto px-4 py-20 w-full">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-fg mb-4">
              {t('soon.title1')} <span className="gradient-text">{t('soon.accent')}</span>
            </h2>
            <p className="text-lg text-fg/60">
              {t('soon.sub')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Bookmark, title: t('soon.bookmarks'), description: t('soon.bookmarksDesc') },
              { icon: Clock, title: t('soon.history'), description: t('soon.historyDesc') },
              { icon: Scale, title: t('soon.compare'), description: t('soon.compareDesc') },
              { icon: Bell, title: t('soon.alerts'), description: t('soon.alertsDesc') },
            ].map((feature, index) => (
              <div
                key={index}
                className="glass rounded-2xl p-6 text-center animate-scale-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="mb-4 flex justify-center">
                  <span className="icon-chip w-14 h-14" aria-hidden="true">
                    <feature.icon className="w-7 h-7" strokeWidth={1.6} />
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-fg mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-fg/60">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
        <Footer />
      </Page>
    </main>
  );
}
