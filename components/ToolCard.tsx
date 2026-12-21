'use client';

import { AITool } from '@/types';
import { useState } from 'react';
import { ExternalLink, TrendingUp } from 'lucide-react';
import { useI18n } from '@/lib/i18n';

interface ToolCardProps {
  tool: AITool;
}

/**
 * ToolCard - Display individual AI tool in a card format
 * Features: Logo, name, description, rating, pricing, tags
 */
export default function ToolCard({ tool }: ToolCardProps) {
  const { t, tr } = useI18n();
  const [logoFailed, setLogoFailed] = useState(false);

  return (
    <div className="glass rounded-2xl p-6 card-hover group relative overflow-hidden">
      {/* Background gradient effect */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-a1/5 to-a2/5" />
      
      {/* Trending badge */}
      {tool.trending && (
        <div className="absolute top-4 right-4 flex items-center gap-1 bg-gradient-to-r from-orange-500 to-red-500 text-white text-xs px-2 py-1 rounded-full">
          <TrendingUp className="w-3 h-3" />
          {t('card.popular')}
        </div>
      )}
      
      <div className="relative z-10">
        {/* Logo and header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-a1/20 to-a2/20 flex items-center justify-center text-lg font-semibold text-a1 border border-fg/10 overflow-hidden">
              {logoFailed ? (
                tool.name.charAt(0)
              ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={`https://www.google.com/s2/favicons?domain=${tool.logo}&sz=64`}
                  alt=""
                  width={28}
                  height={28}
                  loading="lazy"
                  onError={() => setLogoFailed(true)}
                />
              )}
            </div>
            <div>
              <h3 className="text-lg font-semibold text-fg flex items-center gap-2">
                {tool.name}
              </h3>
              <p className="text-xs text-fg/60">{t(`category.${tool.category}`)}</p>
            </div>
          </div>
        </div>
        
        {/* Description */}
        <p className="text-sm text-fg/80 mb-4 line-clamp-2">
          {tr(tool.description)}
        </p>
        
        {/* Pricing */}
        <div className="flex items-center justify-end mb-4">
          <div>
            <span className={`text-xs px-3 py-1 rounded-full font-medium ${
              tool.pricing === 'Free' 
                ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                : tool.pricing === 'Freemium'
                ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                : 'bg-purple-500/20 text-purple-400 border border-purple-500/30'
            }`}>
              {t(`pricing.${tool.pricing}`)}
            </span>
          </div>
        </div>
        
        {/* CTA Button */}
        <a
          href={tool.url}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-a1 to-a2 text-white py-2.5 rounded-xl font-medium hover:from-a1/90 hover:to-a2/90 transition-all duration-300 group-hover:shadow-lg group-hover:shadow-a1/30"
        >
          {t('card.visit')}
          <ExternalLink className="w-4 h-4" />
        </a>
      </div>
    </div>
  );
}
