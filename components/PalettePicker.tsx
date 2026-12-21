'use client';

import { useEffect, useState } from 'react';
import { useI18n } from '@/lib/i18n';

const PALETTES = [
  { id: 'aurora', label: 'Aurora', from: '#06b6d4', to: '#10b981' },
  { id: 'violet', label: 'Violet', from: '#8b5cf6', to: '#d946ef' },
  { id: 'forest', label: 'Forest', from: '#16a34a', to: '#84cc16' },
] as const;

type PaletteId = (typeof PALETTES)[number]['id'];

/**
 * Lets the visitor try color palettes. The choice is saved in localStorage and
 * applied before first paint by the inline script in app/layout.tsx.
 */
export default function PalettePicker() {
  const { t } = useI18n();
  const [palette, setPalette] = useState<PaletteId>('aurora');

  useEffect(() => {
    const current = document.documentElement.getAttribute('data-palette');
    if (PALETTES.some((p) => p.id === current)) setPalette(current as PaletteId);
  }, []);

  const choose = (id: PaletteId) => {
    document.documentElement.setAttribute('data-palette', id);
    try {
      localStorage.setItem('palette', id);
    } catch {}
    setPalette(id);
  };

  return (
    <div className="flex items-center gap-1.5 px-2" role="group" aria-label={t('palette.label')}>
      {PALETTES.map((p) => (
        <button
          key={p.id}
          type="button"
          onClick={() => choose(p.id)}
          aria-label={`${p.label} palette`}
          aria-pressed={palette === p.id}
          title={p.label}
          className={`w-5 h-5 rounded-full border transition-all ${
            palette === p.id ? 'border-fg scale-110 ring-2 ring-fg/20' : 'border-fg/20 hover:scale-110'
          }`}
          style={{ background: `linear-gradient(135deg, ${p.from}, ${p.to})` }}
        />
      ))}
    </div>
  );
}
