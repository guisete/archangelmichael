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
            Archangel Michael Spiritual Check-In
          </CardTitle>
          <CardDescription className="text-lg md:text-xl pt-2">
            Discover your spiritual profile and receive personalized guidance for your journey.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="mb-8 text-muted-foreground">
            Embark on a 9-stage journey of self-reflection based on the nine choirs of angels. Answer 40 questions to understand your spiritual state and unlock a path to deeper faith and growth.
          </p>
          <Button asChild size="lg" className="font-bold text-lg">
            <Link href="/quiz">
              Start Your Journey <ArrowRight className="ml-2" />
            </Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
