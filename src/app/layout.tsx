import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
  title: 'Meu Controle Financeiro | Inteligente',
  description: 'O seu sistema de controle financeiro inteligente para te ajudar a economizar',
};

import Sidebar from '@/components/Sidebar';
import ThemeProvider from '@/components/ThemeProvider';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body className={`${inter.variable} layout-container`}>
        <ThemeProvider>
          <Sidebar />
          <div className="main-content">
            {children}
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
