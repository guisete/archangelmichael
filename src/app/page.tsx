
'use client';

import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Home() {
  return (
    <>
      <div className="container mx-auto px-4 py-8 sm:py-16 flex items-center justify-center min-h-[calc(100vh-5rem)]">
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
             <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link 
                  href="/quiz"
                  className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-lg font-bold ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-11 px-6"
                >
                  Comece Sua Jornada <ArrowRight className="ml-2" />
                </Link>
            </motion.div>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
