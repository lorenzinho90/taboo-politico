import type { Metadata, Viewport } from 'next';
import './globals.css';
import { GameProvider } from '@/lib/gameStore';

export const metadata: Metadata = {
  title: 'Taboo Politico',
  description: 'Il gioco delle parole proibite sulla politica italiana',
  icons: {
    icon: '/favicon.ico',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  themeColor: '#0f0f1a',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="it">
      <body>
        <GameProvider>
          {/* Center content on desktop, full width on mobile */}
          <div className="min-h-dvh flex justify-center" style={{ background: '#0f0f1a' }}>
            <main className="w-full max-w-[430px] relative">
              {children}
            </main>
          </div>
        </GameProvider>
      </body>
    </html>
  );
}
