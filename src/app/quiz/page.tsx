
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { quizData, Question as QuestionType } from '@/lib/quiz-data';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { AnimatedButton } from '@/components/ui/animated-button';
import { Progress } from '@/components/ui/progress';
import { Input } from '@/components/ui/input';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import Image from 'next/image';

const TESTIMONIAL_BREAK_INDEX = 7; // Show after question 8 (index 7)
const SECOND_TESTIMONIAL_BREAK_INDEX = 12; // Show after question 13 (index 12)

export default function QuizPage() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [quizStarted, setQuizStarted] = useState(false);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [direction, setDirection] = useState(1);
  const [showTestimonial, setShowTestimonial] = useState(false);
  const [showSecondTestimonial, setShowSecondTestimonial] = useState(false);
  const [showFinalizationCard, setShowFinalizationCard] = useState(false);

  const stage = quizData[0];
  const totalQuestions = stage.questions.length;
  const currentQuestion: QuestionType | undefined = stage.questions[currentQuestionIndex];

  const handleStartQuiz = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      setQuizStarted(true);
    }
  };
  
  const handleAnswer = (optionScore: number) => {
    setDirection(1);
    const newScore = score + optionScore;
    setScore(newScore);

    if (currentQuestionIndex === TESTIMONIAL_BREAK_INDEX) {
        setShowTestimonial(true);
        return;
    }

    if (currentQuestionIndex === SECOND_TESTIMONIAL_BREAK_INDEX) {
        setShowSecondTestimonial(true);
        return;
    }

    const isLastQuestion = currentQuestionIndex === totalQuestions - 1;

    if (isLastQuestion) {
      setShowFinalizationCard(true);
    } else {
      setCurrentQuestionIndex(prev => prev + 1);
    }
  };
  
  const handleContinueFromTestimonial = () => {
    setShowTestimonial(false);
    setCurrentQuestionIndex(prev => prev + 1);
  }

  const handleContinueFromSecondTestimonial = () => {
    setShowSecondTestimonial(false);
    setCurrentQuestionIndex(prev => prev + 1);
  }

  const handleGoToResults = () => {
    router.push(`/results?score=${score}`);
  };

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? '100%' : '-100%',
      opacity: 0
    }),
    center: {
      x: 0,
      opacity: 1
    },
    exit: (direction: number) => ({
      x: direction < 0 ? '100%' : '-100%',
      opacity: 0
    })
  };
  
  return (
    <div className="container mx-auto px-4 py-8 flex flex-col items-center min-h-screen justify-center">
      {!quizStarted ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md"
        >
          <Card className="shadow-xl">
            <CardHeader>
              <CardTitle className="text-3xl font-headline text-center">Antes de começarmos...</CardTitle>
              <CardDescription className="text-center">Qual é o seu nome?</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleStartQuiz} className="flex flex-col gap-4">
                <Input 
                  value={name} 
                  onChange={(e) => setName(e.target.value)} 
                  placeholder="Digite seu nome" 
                  required 
                  className="text-center text-lg h-12"
                />
                <AnimatedButton type="submit" size="lg">Começar Quiz</AnimatedButton>
              </form>
            </CardContent>
          </Card>
        </motion.div>
      ) : showTestimonial ? (
         <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-2xl"
        >
            <Card className="shadow-xl">
                <CardHeader className="text-center">
                    <CardTitle className="text-3xl font-headline">O que estão dizendo sobre este devocional</CardTitle>
                    <CardDescription>Transformações reais em 40 dias de oração e proteção com o Arcanjo Miguel.</CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col items-center gap-6">
                     <Carousel className="w-full max-w-xs sm:max-w-sm" opts={{loop: true}}>
                        <CarouselContent>
                            <CarouselItem>
                                <div className="p-1">
                                    <Image src="https://i.imgur.com/kuKFE07.png" alt="Depoimento 1" width={400} height={500} className="rounded-lg" data-ai-hint="testimonial person" />
                                </div>
                            </CarouselItem>
                            <CarouselItem>
                               <div className="p-1">
                                    <Image src="https://i.imgur.com/roAyshg.png" alt="Depoimento 2" width={400} height={500} className="rounded-lg" data-ai-hint="testimonial person" />
                                </div>
                            </CarouselItem>
                        </CarouselContent>
                        <CarouselPrevious className="left-2" />
                        <CarouselNext className="right-2" />
                    </Carousel>
                    <AnimatedButton onClick={handleContinueFromTestimonial} size="lg">Continuar o Quiz</AnimatedButton>
                </CardContent>
            </Card>
        </motion.div>
      ) : showSecondTestimonial ? (
        <motion.div
         initial={{ opacity: 0, scale: 0.9 }}
         animate={{ opacity: 1, scale: 1 }}
         transition={{ duration: 0.5 }}
         className="w-full max-w-2xl"
       >
           <Card className="shadow-xl">
               <CardHeader className="text-center">
                   <CardTitle className="text-3xl font-headline">Resultados que aquecem o coração</CardTitle>
                   <CardDescription>Pessoas comuns que abriram espaço para a graça e viram mudanças concretas.</CardDescription>
               </CardHeader>
               <CardContent className="flex flex-col items-center gap-6">
                    <Image src="https://i.imgur.com/cz8iobZ.png" alt="Depoimento 3" width={400} height={500} className="rounded-lg" data-ai-hint="testimonial person" />
                    <AnimatedButton onClick={handleContinueFromSecondTestimonial} size="lg">Continuar o Quiz</AnimatedButton>
               </CardContent>
           </Card>
       </motion.div>
      ) : showFinalizationCard ? (
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="w-full max-w-2xl"
        >
            <Card className="shadow-xl">
                <CardHeader className="text-center">
                    <CardTitle className="text-3xl font-headline">Parabéns por concluir sua jornada!</CardTitle>
                    <CardDescription>Clique no botão abaixo para receber seu presente.</CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col items-center gap-6 pt-6">
                    <div className="my-6">
                      <div dangerouslySetInnerHTML={{
                        __html: `
                          <script type="text/javascript"> 
                            var s=document.createElement("script"); 
                            s.src="https://scripts.converteai.net/lib/js/smartplayer-wc/v4/sdk.js"; 
                            s.async=true;
                            document.head.appendChild(s); 
                          </script> 
                          <div id="ifr_689e516094343208504f0cfd_wrapper" style="margin: 0 auto; width: 100%; max-width: 400px;"> 
                            <div style="position: relative; padding: 177.77777777777777% 0 0 0;" id="ifr_689e516094343208504f0cfd_aspect"> 
                              <iframe frameborder="0" allowfullscreen src="about:blank" id="ifr_689e516094343208504f0cfd" style="position: absolute; top: 0; left: 0; width: 100%; height: 100%;" referrerpolicy="origin" onload="this.onload=null, this.src='https://scripts.converteai.net/eb579881-cd3f-4188-ab9e-e6a7a2bb9f69/players/689e516094343208504f0cfd/v4/embed.html' +(location.search||'?') +'&vl=' +encodeURIComponent(location.href)"></iframe> 
                            </div> 
                          </div>
                        `
                      }} />
                    </div>
                    <a
                      href="https://checkout.vendeagora.com/api/public/shopify?product=917541223684&store=9175"
                      className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 h-11 px-8 font-body animate-pulse-strong bg-accent hover:bg-accent/90 text-accent-foreground shadow-lg shadow-accent/50"
                    >
                      Receber meu Rosário
                    </a>
                </CardContent>
            </Card>
        </motion.div>
      ) : currentQuestion ? (
        <Card className="w-full max-w-3xl shadow-xl">
          <CardHeader>
              <p className="text-sm text-muted-foreground font-headline text-center">Pergunta {currentQuestionIndex + 1} de {totalQuestions}</p>
              <Progress value={((currentQuestionIndex + 1) / totalQuestions) * 100} className="h-3 mt-2" />
          </CardHeader>
          <CardContent className="overflow-hidden relative min-h-[26rem] sm:min-h-[22rem]">
            <AnimatePresence initial={false} custom={direction}>
                <motion.div
                  key={currentQuestionIndex}
                  custom={direction}
                  variants={variants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.5 }}
                  className="absolute inset-0 px-2 py-4 sm:p-4 flex flex-col justify-center"
                >
                  <div className="text-center">
                      <CardDescription className="text-lg md:text-xl mb-4 sm:mb-6 min-h-[4rem] flex items-center justify-center px-4">
                        {name}, {currentQuestion.text.charAt(0).toLowerCase() + currentQuestion.text.slice(1)}
                      </CardDescription>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-2">
                      {currentQuestion.options.map((option) => (
                      <AnimatedButton
                          key={option.text}
                          onClick={() => handleAnswer(option.score)}
                          variant="outline"
                          className="h-auto whitespace-normal text-sm sm:text-base p-3 md:px-4 flex items-center justify-center"
                      >
                          {option.text}
                      </AnimatedButton>
                      ))}
                  </div>
                </motion.div>
            </AnimatePresence>
          </CardContent>
        </Card>
      ) : null}
    </div>
  );
}
