import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight, Feather } from 'lucide-react';

export default function Home() {
  return (
    <div className="container mx-auto px-4 py-8 sm:py-16 flex items-center justify-center min-h-[calc(100vh-80px)]">
      <Card className="w-full max-w-2xl text-center shadow-xl transform hover:scale-105 transition-transform duration-300">
        <CardHeader className="items-center pb-4">
          <div className="p-4 bg-primary/20 rounded-full mb-4">
            <Feather className="w-10 h-10 text-accent" />
          </div>
          <CardTitle className="font-headline text-4xl md:text-5xl tracking-tight">
            Descubra como viver uma Quaresma poderosa com o Arcanjo Miguel
          </CardTitle>
          <CardDescription className="text-lg md:text-xl pt-2">
            Descubra seu perfil espiritual e receba orientação personalizada para sua jornada.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="mb-8 text-muted-foreground">
            Embarque em uma jornada de 9 estágios de autorreflexão baseada nos nove coros de anjos. Responda a 40 perguntas para entender seu estado espiritual e desvendar um caminho para uma fé e crescimento mais profundos.
          </p>
          <Button asChild size="lg" className="font-bold text-lg">
            <Link href="/quiz">
              Comece Sua Jornada <ArrowRight className="ml-2" />
            </Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
