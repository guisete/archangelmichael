
'use client';

import { Suspense, useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import { getResults } from "./actions";
import { type Profile } from "@/lib/quiz-data";
import { type SelectPersonalizedResourcesOutput } from "@/ai/flows/select-personalized-resources";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { AnimatedButton } from "@/components/ui/animated-button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Award, Book, Heart, Flame, Shield, Star, Target } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

type ResultsData = {
    profile: Profile;
    resources: SelectPersonalizedResourcesOutput;
};

function ResultsContent() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const scoreParam = searchParams.get('score');

    const [data, setData] = useState<ResultsData | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        if (!scoreParam) {
            router.push('/');
            return;
        }

        const score = parseInt(scoreParam, 10);
        if (isNaN(score)) {
            setError("Pontuação inválida. Por favor, tente refazer o quiz.");
            setIsLoading(false);
            return;
        }

        let isMounted = true;
        
        getResults(score)
            .then(results => {
                if (isMounted) {
                    setData(results);
                }
            })
            .catch(err => {
                console.error(err);
                if (isMounted) {
                    setError("Falha ao carregar seus resultados. Por favor, tente novamente.");
                }
            })
            .finally(() => {
                if (isMounted) {
                    setIsLoading(false);
                }
            });

        return () => {
            isMounted = false;
        };

    }, [scoreParam, router]);

    if (isLoading) {
        return <LoadingSkeleton />;
    }

    if (error) {
        return (
            <div className="text-center text-destructive">
                <p>{error}</p>
                <AnimatedButton asChild className="mt-4"><Link href="/quiz">Tente Novamente</Link></AnimatedButton>
            </div>
        );
    }
    
    if (!data) {
        // This case should ideally not be reached if loading and error states are handled correctly
        return null;
    }

    const { profile, resources } = data;
    
    const resourceItems = [
        { icon: Flame, title: "Oração Recomendada", content: resources.prayer || '' },
        { icon: Heart, title: "Novena Recomendada", content: resources.novena || '' },
        { icon: Star, title: "Plano de Crescimento de 40 Dias", content: resources.growthPlan || '' },
        { icon: Book, title: "Lista de Leitura", content: resources.readingList || '' },
        { icon: Target, title: "Propósito Semanal", content: resources.weeklyPurpose || '' },
        { icon: Shield, title: "Intenções Especiais", content: resources.specialIntentions || '' },
    ];

    return (
        <div className="w-full max-w-4xl mx-auto">
            <Card className="mb-8 text-center shadow-xl">
                <CardHeader>
                    <div className="flex justify-center mb-4">
                        <Award className="w-16 h-16 text-accent" />
                    </div>
                    <p className="text-lg font-semibold text-muted-foreground">Seu Perfil Espiritual</p>
                    <CardTitle className="text-5xl font-headline">{profile.name}</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-lg text-muted-foreground max-w-2xl mx-auto">{profile.description}</p>
                </CardContent>
            </Card>

            <Card className="shadow-xl">
                <CardHeader>
                    <CardTitle className="font-headline text-3xl text-center">Seus Recursos Personalizados</CardTitle>
                    <CardDescription className="text-center">Aqui está uma orientação para sua jornada espiritual, selecionada apenas para você.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Accordion type="single" collapsible defaultValue={resourceItems[0].title}>
                        {resourceItems.map((item, index) => (
                             <AccordionItem value={item.title} key={index}>
                                <AccordionTrigger className="text-xl font-semibold">
                                    <div className="flex items-center gap-4">
                                        <item.icon className="w-6 h-6 text-accent" />
                                        {item.title}
                                    </div>
                                </AccordionTrigger>
                                <AccordionContent className="text-lg pl-10">
                                    {item.content}
                                </AccordionContent>
                            </AccordionItem>
                        ))}
                    </Accordion>
                </CardContent>
            </Card>
            
            <div className="text-center mt-8">
                <AnimatedButton size="lg" onClick={() => router.push('/quiz')}>
                    Refazer o Quiz
                </AnimatedButton>
            </div>
        </div>
    );
}

function LoadingSkeleton() {
    return (
        <div className="w-full max-w-4xl mx-auto">
            <Card className="mb-8 text-center">
                <CardHeader>
                    <div className="flex justify-center mb-4">
                        <Skeleton className="w-16 h-16 rounded-full" />
                    </div>
                    <Skeleton className="h-6 w-1/2 mx-auto" />
                    <Skeleton className="h-12 w-3/4 mx-auto mt-2" />
                </CardHeader>
                <CardContent>
                    <Skeleton className="h-5 w-full" />
                    <Skeleton className="h-5 w-2/3 mx-auto mt-2" />
                </CardContent>
            </Card>
             <Card>
                <CardHeader>
                    <Skeleton className="h-8 w-1/2 mx-auto" />
                    <Skeleton className="h-5 w-3/4 mx-auto mt-2" />
                </CardHeader>
                <CardContent className="space-y-4">
                    <Skeleton className="h-12 w-full" />
                    <Skeleton className="h-12 w-full" />
                    <Skeleton className="h-12 w-full" />
                </CardContent>
            </Card>
        </div>
    );
}

export default function ResultsPage() {
    return (
      <>
        <div className="container mx-auto px-4 py-8">
            <Suspense fallback={<LoadingSkeleton />}>
                <ResultsContent />
            </Suspense>
        </div>
      </>
    );
}
