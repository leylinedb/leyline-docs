import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { RootProvider } from 'fumadocs-ui/provider/next';
import LeylineSearch from '@/components/search';
import './global.css';

// The landing page supplies the icons, and both halves are served from the
// same origin - so point at its files rather than shipping a second set that
// then has to be kept in step.
export const metadata: Metadata = {
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon.ico', sizes: '48x48' },
    ],
    apple: '/apple-touch-icon.png',
  },
  // The docs are one scaffolding page so far. robots.txt keeps crawlers from
  // fetching them, but a page that is linked from somewhere else can still be
  // indexed without ever being crawled - this is the half that actually keeps
  // it out of results. Remove both when the docs are written.
  robots: { index: false, follow: false },
};

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="dark" data-docs-section="request" style={{ colorScheme: 'dark' }} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "try{let r=document.documentElement;r.dataset.docsExplorer=localStorage.getItem('leyline.docs.explorer')==='closed'?'closed':'open';let w=Number(localStorage.getItem('leyline.docs.explorer.width'));if(Number.isFinite(w)&&w>=240&&w<=480)r.style.setProperty('--docs-sidebar-width',w+'px');r.dataset.docsSection=['request','response','errors','examples','code'].find(s=>location.hash==='#'+s||location.hash.startsWith('#'+s+'-'))||'request';let t=localStorage.getItem('theme');if(!t){let lt=localStorage.getItem('leyline-theme');if(lt==='light'||lt==='dark')localStorage.setItem('theme',lt)}}catch{}" }} />
      </head>
      <body className="flex flex-col min-h-screen">
        <RootProvider
          theme={{ defaultTheme: 'dark', enableSystem: true }}
          search={{ SearchDialog: LeylineSearch }}
        >
          {children}
        </RootProvider>
      </body>
    </html>
  );
}
