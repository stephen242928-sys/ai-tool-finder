import type { Metadata } from 'next';
import './globals.css';
import { LanguageProvider } from '@/lib/i18n';

/**
 * Root Layout - Application wrapper with metadata
 */
export const metadata: Metadata = {
  title: 'AI Tool Finder - Eng yaxshi AI vositalarni toping',
  description: "Ish, o'qish va ijod uchun tanlab olingan AI vositalar katalogi: yozish, rasm, video, dasturlash, audio va tadqiqot.",
  keywords: 'AI tools, artificial intelligence, productivity, writing tools, image generation, video creation, coding tools, marketing tools',
  authors: [{ name: 'AI Tool Finder Team' }],
  openGraph: {
    title: 'AI Tool Finder - Eng yaxshi AI vositalarni toping',
    description: "O'zingizga mos AI vositani tanlab olingan katalogdan toping",
    type: 'website',
  },
};

const THEME_SCRIPT = `(function(){try{var t=localStorage.getItem('theme');if(t!=='light'&&t!=='dark'){t=window.matchMedia('(prefers-color-scheme: light)').matches?'light':'dark';}document.documentElement.setAttribute('data-theme',t);var pl=localStorage.getItem('palette');if(pl==='violet'||pl==='forest'||pl==='aurora'){document.documentElement.setAttribute('data-palette',pl);}}catch(e){}})();`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="uz" data-theme="dark" data-palette="aurora" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body className="antialiased">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
