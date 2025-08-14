import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight } from 'lucide-react';
import { Header } from '@/components/layout/header';

export default function Home() {
  return (
    <>
      <Header />
      <div className="container mx-auto px-4 py-8 sm:py-16 flex items-center justify-center min-h-[calc(100vh-80px)]">
        <Card className="w-full max-w-2xl text-center shadow-xl transform hover:scale-105 transition-transform duration-300">
          <CardHeader className="items-center pb-4">
            <CardTitle className="font-headline text-4xl md:text-5xl tracking-tight">
              Descubra como viver uma Quaresma poderosa com o Arcanjo Miguel
            </CardTitle>
            <CardDescription className="text-lg md:text-xl pt-2">
              Descubra seu perfil espiritual e receba orientação personalizada para sua jornada.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="mb-8 text-muted-foreground">
              Participe de um quiz espiritual, acumule pontos e ganhe um presente especial: um <strong className="font-bold text-foreground">Rosário de pedras naturais.</strong>
            </p>
            <Button asChild size="lg" className="font-bold text-lg">
              <Link href="/quiz">
                Comece Sua Jornada <ArrowRight className="ml-2" />
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
