'use client';

import { useState, useEffect } from 'react';
import { Search, Mic, Sparkles } from 'lucide-react';
import { aiTools } from '@/data/tools';
import { useI18n } from '@/lib/i18n';
import type { TKey } from '@/lib/dictionaries';

const SUGGESTION_KEYS = [1, 2, 3, 4, 5, 6, 7, 8].map((n) => `suggest.${n}` as TKey);

interface HeroProps {
  onSearch: (query: string) => void;
  initialQuery?: string;
}

/**
 * Hero Section - Main landing area with search
 * Features: Large heading, search input, animated placeholders, voice input UI
 */
export default function Hero({ onSearch, initialQuery = '' }: HeroProps) {
  const [query, setQuery] = useState(initialQuery);
  const { t } = useI18n();
  const [placeholderIndex, setPlaceholderIndex] = useState(0);
  const [isTyping, setIsTyping] = useState(false);

  // Animated placeholder rotation
  useEffect(() => {
    const interval = setInterval(() => {
      if (!isTyping) {
        setPlaceholderIndex((i) => (i + 1) % SUGGESTION_KEYS.length);
      }
    }, 4000);

    return () => clearInterval(interval);
  }, [isTyping]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(query);
  };

  const handleQuickSearch = (suggestion: string) => {
    setQuery(suggestion);
    onSearch(suggestion);
  };

  return (
    <section className="relative min-h-[70vh] flex items-center justify-center px-4 py-20 overflow-hidden">
      {/* Animated background effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-a1/10 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-a2/10 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-a1/5 to-a2/5 rounded-full blur-3xl" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-4xl mx-auto text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6 animate-slide-down">
          <Sparkles className="w-4 h-4 text-a1" />
          <span className="text-sm text-fg/80">{t('hero.badge', { n: aiTools.length })}</span>
        </div>

        {/* Main heading */}
        <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold mb-6 animate-slide-up">
          <span className="gradient-text">{t('hero.title1')}</span>
          <br />
          <span className="text-fg">{t('hero.title2')}</span>
        </h1>

        {/* Subheading */}
        <p className="text-lg md:text-xl text-fg/60 mb-12 max-w-2xl mx-auto animate-slide-up" style={{ animationDelay: '0.1s' }}>
          {t('hero.subtitle')}
        </p>

        {/* Search form */}
        <form onSubmit={handleSearch} className="animate-slide-up" style={{ animationDelay: '0.2s' }}>
          <div className="relative max-w-2xl mx-auto">
            <div className="glass-strong rounded-2xl p-2 flex items-center gap-2 glow-hover">
              {/* Search icon */}
              <div className="pl-4">
                <Search className="w-5 h-5 text-fg/60" />
              </div>

              {/* Input */}
              <input
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setIsTyping(true);
                }}
                onBlur={() => setIsTyping(false)}
                placeholder={t(SUGGESTION_KEYS[placeholderIndex])}
                className="flex-1 min-w-0 bg-transparent border-none outline-none text-fg placeholder-fg/45 text-base md:text-lg px-2 py-3"
              />

              {/* Voice input (UI only) */}
              <button
                type="button"
                className="p-3 rounded-xl hover:bg-fg/5 transition-colors"
                title={t('hero.voice')}
              >
                <Mic className="w-5 h-5 text-fg/60" />
              </button>

              {/* Search button */}
              <button
                type="submit"
                className="px-6 py-3 bg-gradient-to-r from-a1 to-a2 text-white rounded-xl font-medium hover:from-a1/90 hover:to-a2/90 transition-all duration-300 hover:shadow-lg hover:shadow-a1/30"
              >
                {t('hero.search')}
              </button>
            </div>
          </div>
        </form>

        {/* Quick search suggestions */}
        <div className="mt-8 flex flex-wrap gap-3 justify-center animate-fade-in" style={{ animationDelay: '0.3s' }}>
          <span className="text-sm text-fg/45">{t('hero.popular')}</span>
          {SUGGESTION_KEYS.slice(0, 4).map((key) => (
            <button
              key={key}
              onClick={() => handleQuickSearch(t(key))}
              className="text-sm px-4 py-2 rounded-full glass hover:bg-fg/10 text-fg/80 hover:text-fg transition-all duration-300"
            >
              {t(key)}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
