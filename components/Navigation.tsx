'use client';

import ThemeToggle from './ThemeToggle';
import PalettePicker from './PalettePicker';
import LanguageSwitcher from './LanguageSwitcher';
import { useI18n } from '@/lib/i18n';
import { useState } from 'react';
import { Menu, X, Sparkles, Bookmark, History, GitCompare, User } from 'lucide-react';

/**
 * Navigation - Top navigation bar
 * Future features: Auth, bookmarks, history, comparison
 */
export default function Navigation() {
  const { t } = useI18n();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { name: t('nav.explore'), href: '#', active: true },
    { name: t('nav.categories'), href: '#categories' },
    { name: t('nav.popular'), href: '#trending' },
  ];

  const futureFeatures = [
    { name: t('nav.bookmarks'), icon: Bookmark, badge: t('nav.soon') },
    { name: t('nav.history'), icon: History, badge: t('nav.soon') },
    { name: t('nav.compare'), icon: GitCompare, badge: t('nav.soon') },
  ];

  return (
    <nav className="sticky top-0 z-50 glass-strong border-b border-fg/10">
      <div className="max-w-7xl mx-auto px-3 sm:px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-a1 to-a2 flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div className="hidden min-[400px]:block">
              <h1 className="text-lg sm:text-xl font-bold gradient-text whitespace-nowrap">AI Tool Finder</h1>
              <p className="text-xs text-fg/45 hidden sm:block">{t('nav.tagline')}</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className={`text-sm font-medium transition-colors ${
                  item.active
                    ? 'text-fg'
                    : 'text-fg/60 hover:text-fg'
                }`}
              >
                {item.name}
              </a>
            ))}
          </div>

          {/* Right side - Future features */}
          <div className="hidden lg:flex items-center gap-3">
            {futureFeatures.map((feature) => (
              <button
                key={feature.name}
                className="relative p-2 rounded-xl hover:bg-fg/5 transition-colors text-fg/60 hover:text-a1 group"
                title={feature.name}
              >
                <feature.icon className="w-5 h-5" strokeWidth={1.6} />
                {feature.badge && (
                  <span className="absolute -top-1 -right-1 text-[10px] px-1.5 py-0.5 bg-a1 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                    {feature.badge}
                  </span>
                )}
              </button>
            ))}
            
            <LanguageSwitcher />
            <PalettePicker />
            <ThemeToggle />
            <div className="h-6 w-px bg-fg/10 mx-2" />
            
            <button className="px-4 py-2 rounded-lg bg-fg/5 hover:bg-fg/10 transition-colors text-sm font-medium text-fg/80 hover:text-fg flex items-center gap-2">
              <User className="w-4 h-4" />
              {t('nav.signIn')}
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden flex items-center gap-0.5 sm:gap-1">
          <LanguageSwitcher />
          <ThemeToggle />
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-fg/5 transition-colors"
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6 text-fg" />
            ) : (
              <Menu className="w-6 h-6 text-fg" />
            )}
          </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-fg/10 animate-slide-down">
          <div className="px-4 py-4 space-y-3">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className={`block px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  item.active
                    ? 'bg-fg/5 text-fg'
                    : 'text-fg/60 hover:bg-fg/5 hover:text-fg'
                }`}
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.name}
              </a>
            ))}
            <div className="pt-3 border-t border-fg/10 flex items-center justify-between">
              <span className="text-sm text-fg/60">{t('palette.label')}</span>
              <PalettePicker />
            </div>
            <div className="pt-3 border-t border-fg/10">
              <button className="w-full px-4 py-2 rounded-lg bg-gradient-to-r from-a1 to-a2 text-white text-sm font-medium">
                {t('nav.signIn')}
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
