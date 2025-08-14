import type { Metadata } from 'next';
import { Toaster } from "@/components/ui/toaster";
import Script from 'next/script';
import './globals.css';

export const metadata: Metadata = {
  title: 'Check-In Espiritual Arcanjo Miguel',
  description: 'Um quiz progressivo para encontrar seu perfil espiritual e receber orientação personalizada.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="dark" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Alegreya:wght@400;700&display=swap" rel="stylesheet" />
        <Script
          src="https://scripts.converteai.net/lib/js/smartplayer-wc/v4/sdk.js"
          strategy="afterInteractive"
          async
        />
      </head>
      <body className="font-body antialiased bg-background text-foreground min-h-screen flex flex-col">
        <main className="flex-grow">
          {children}
        </main>
        <Toaster />
      </body>
    </html>
  );
}
