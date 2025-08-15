
import type { Metadata } from 'next';
import { Cinzel } from 'next/font/google';
import { Toaster } from "@/components/ui/toaster";
import './globals.css';

const cinzel = Cinzel({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-cinzel',
});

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
    <html lang="pt-BR" className={`${cinzel.variable} dark`} suppressHydrationWarning>
      <body className="font-body antialiased bg-background text-foreground min-h-screen flex flex-col">
        <main className="flex-grow">
          {children}
        </main>
        <Toaster />
        <script
          src="https://cdn.utmify.com.br/scripts/utms/latest.js"
          data-utmify-prevent-xcod-sck
          data-utmify-prevent-subids
          async
          defer
        ></script>
      </body>
    </html>
  );
}
