'use client';

import { AITool } from '@/types';
import ToolCard from './ToolCard';
import { Sparkles, TrendingUp } from 'lucide-react';
import { useI18n } from '@/lib/i18n';

interface RecommendationsProps {
  tools: AITool[];
  query?: string;
  title?: string;
  subtitle?: string;
  showTrending?: boolean;
}

/**
 * Recommendations Section - Display recommended or filtered tools
 */
export default function Recommendations({
  tools,
  query,
  title,
  subtitle,
  showTrending = false,
}: RecommendationsProps) {
  const { t } = useI18n();

  const sectionTitle =
    title ||
    (query
      ? t('recs.resultsFor', { q: query })
      : showTrending
      ? t('recs.popular')
      : t('recs.recommended'));

  const sectionSubtitle =
    subtitle ||
    (query
      ? tools.length === 1
        ? t('recs.foundOne')
        : t('recs.foundMany', { n: tools.length })
      : showTrending
      ? t('recs.popularSub')
      : t('recs.recommendedSub'));

  if (tools.length === 0) {
    return (
      <section className="py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="glass rounded-2xl p-12 text-center">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-2xl font-semibold text-fg mb-2">{t('recs.none')}</h3>
            <p className="text-fg/60">{t('recs.noneHint')}</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-3">
            {showTrending ? (
              <TrendingUp className="w-6 h-6 text-orange-400" />
            ) : (
              <Sparkles className="w-6 h-6 text-a1" />
            )}
            <h2 className="text-3xl md:text-4xl font-bold text-fg">{sectionTitle}</h2>
          </div>
          <p className="text-fg/60">{sectionSubtitle}</p>
        </div>

        {/* Tools Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tools.map((tool, index) => (
            <div
              key={tool.id}
              className="animate-scale-in"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <ToolCard tool={tool} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
