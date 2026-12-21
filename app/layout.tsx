import type { Metadata } from 'next';
import './globals.css';

/**
 * Root Layout - Application wrapper with metadata
 */
export const metadata: Metadata = {
  title: 'AI Tool Finder - Discover the Best AI Tools',
  description: 'Explore our curated collection of AI-powered tools to boost your productivity, creativity, and efficiency. From writing to coding, find the perfect AI tool for your needs.',
  keywords: 'AI tools, artificial intelligence, productivity, writing tools, image generation, video creation, coding tools, marketing tools',
  authors: [{ name: 'AI Tool Finder Team' }],
  openGraph: {
    title: 'AI Tool Finder - Discover the Best AI Tools',
    description: 'Find the perfect AI tool for your needs from our curated collection',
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
    <html lang="en" data-theme="dark" data-palette="aurora" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
