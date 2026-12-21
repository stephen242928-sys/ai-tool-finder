'use client';

import { Sparkles } from 'lucide-react';
import { useI18n } from '@/lib/i18n';

/**
 * Footer - Brand, section links and copyright
 */
export default function Footer() {
  const { t } = useI18n();
  const currentYear = new Date().getFullYear();

  const links = [
    { name: t('footer.explore'), href: '#results' },
    { name: t('nav.categories'), href: '#categories' },
    { name: t('nav.popular'), href: '#trending' },
  ];

  return (
    <footer className="border-t border-fg/10 mt-20">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          {/* Brand section */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-a1 to-a2 flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-xl font-bold gradient-text">AI Tool Finder</h2>
            </div>
            <p className="text-fg/60 text-sm max-w-xs">{t('footer.about')}</p>
          </div>

          {/* Section links */}
          <div className="md:justify-self-end">
            <h3 className="text-fg font-semibold mb-4">{t('footer.product')}</h3>
            <ul className="space-y-3">
              {links.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-sm text-fg/60 hover:text-fg transition-colors">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-fg/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-fg/45">
            © {currentYear} AI Tool Finder. {t('footer.rights')}
          </p>
          <p className="text-sm text-fg/45">{t('footer.built')}</p>
        </div>
      </div>
    </footer>
  );
}
