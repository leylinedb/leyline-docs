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
};

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="dark" data-docs-section="request" style={{ colorScheme: 'dark' }} suppressHydrationWarning>
      <head>
        {/* Static same-origin script (rather than inline) for strict script-src 'self' CSP compatibility. */}
        <script src="/docs/boot.js" />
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
