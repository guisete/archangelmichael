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
        
        <link rel="preload" href="https://scripts.converteai.net/eb579881-cd3f-4188-ab9e-e6a7a2bb9f69/players/689e516094343208504f0cfd/v4/embed.html" />
        <Script id="vturb-performance-tracking" strategy="beforeInteractive">
          {`!function(i,n){i._plt=i._plt||(n&&n.timeOrigin?n.timeOrigin+n.now():Date.now())}(window,performance);`}
        </Script>
        <link rel="preload" href="https://scripts.converteai.net/eb579881-cd3f-4188-ab9e-e6a7a2bb9f69/players/689e516094343208504f0cfd/v4/player.js" as="script" />
        <link rel="preload" href="https://scripts.converteai.net/lib/js/smartplayer-wc/v4/smartplayer.js" as="script" />
        <link rel="preload" href="https://cdn.converteai.net/eb579881-cd3f-4188-ab9e-e6a7a2bb9f69/689e515aba4d516c68aefb7e/main.m3u8" as="fetch" />
        <link rel="dns-prefetch" href="https://cdn.converteai.net" />
        <link rel="dns-prefetch" href="https://scripts.converteai.net" />
        <link rel="dns-prefetch" href="https://images.converteai.net" />
        <link rel="dns-prefetch" href="https://api.vturb.com.br" />
      </head>
      <body className="font-body antialiased bg-background text-foreground min-h-screen flex flex-col">
        <main className="flex-grow">
          {children}
        </main>
        <Toaster />
        <Script src="https://scripts.converteai.net/eb579881-cd3f-4188-ab9e-e6a7a2bb9f69/players/689e516094343208504f0cfd/v4/player.js" strategy="lazyOnload" async />
      </body>
    </html>
  );
}
