'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { quizData, Stage, Question as QuestionType } from '@/lib/quiz-data';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { AngelWing } from '@/components/icons/angel-wing';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import { Header } from '@/components/layout/header';

export default function QuizPage() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [quizStarted, setQuizStarted] = useState(false);
  const [currentStageIndex, setCurrentStageIndex] = useState(0);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [showStageFeedback, setShowStageFeedback] = useState(false);
  const [direction, setDirection] = useState(1);

  const currentStage: Stage = quizData[currentStageIndex];
  const currentQuestion: QuestionType = currentStage.questions[currentQuestionIndex];
  const totalQuestionsInQuiz = quizData.reduce((acc, stage) => acc + stage.questions.length, 0);
  const questionsAnswered = quizData.slice(0, currentStageIndex).reduce((acc, stage) => acc + stage.questions.length, 0) + currentQuestionIndex;

  const handleStartQuiz = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      setQuizStarted(true);
    }
  };
  
  const handleAnswer = (optionScore: number) => {
    setDirection(1);
    setScore(prev => prev + optionScore);

    const isLastQuestionInStage = currentQuestionIndex === currentStage.questions.length - 1;
    const isLastStage = currentStageIndex === quizData.length - 1;

    if (isLastQuestionInStage) {
      if (isLastStage) {
        router.push(`/results?score=${score + optionScore}`);
      } else {
        setShowStageFeedback(true);
      }
    } else {
      setCurrentQuestionIndex(prev => prev + 1);
    }
  };

  const handleNextStage = () => {
    setDirection(1);
    setCurrentStageIndex(prev => prev + 1);
    setCurrentQuestionIndex(0);
    setShowStageFeedback(false);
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
    <>
      <Header />
      <div className="container mx-auto px-4 py-8 flex flex-col items-center min-h-[calc(100vh-80px)] justify-center">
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
                  <Button type="submit" size="lg">Começar Quiz</Button>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        ) : (
          <Card className="w-full max-w-3xl shadow-xl">
            <CardHeader>
              <div className="mb-4">
                <p className="text-sm text-muted-foreground font-headline">Estágio {currentStageIndex + 1} de {quizData.length}</p>
                <CardTitle className="text-3xl font-headline">{currentStage.name}</CardTitle>
                <div className="relative mt-4">
                  <Progress value={(questionsAnswered / totalQuestionsInQuiz) * 100} className="h-3" />
                  <div className="absolute top-1/2 -translate-y-1/2 w-full flex justify-between">
                    {quizData.map((_, index) => (
                        <AngelWing key={index} className={cn("w-6 h-6 transition-colors", 
                            index < currentStageIndex ? 'text-accent' : 
                            index === currentStageIndex ? 'text-accent/70 animate-pulse' : 'text-border'
                        )} />
                    ))}
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent className="overflow-hidden relative min-h-[22rem]">
              <AnimatePresence initial={false} custom={direction}>
                {showStageFeedback ? (
                  <motion.div
                    key="feedback"
                    custom={direction}
                    variants={variants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.5 }}
                    className="text-center flex flex-col justify-center items-center h-full absolute inset-0 p-4 sm:p-6"
                  >
                    <h2 className="text-2xl font-bold font-headline text-accent">{currentStage.feedback.message}</h2>
                    <p className="mt-4 text-lg italic">"{currentStage.feedback.reflection}"</p>
                    <Button onClick={handleNextStage} className="mt-8">Continuar para o Próximo Estágio</Button>
                  </motion.div>
                ) : (
                  <motion.div
                    key={currentStageIndex + '-' + currentQuestionIndex}
                    custom={direction}
                    variants={variants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.5 }}
                    className="absolute inset-0 p-2 sm:p-4 flex flex-col justify-center"
                  >
                    <div className="text-center">
                        <p className="text-muted-foreground text-sm">Pergunta {currentQuestionIndex + 1}/{currentStage.questions.length}</p>
                        <CardDescription className="text-base md:text-xl my-2 md:my-3 min-h-[3rem] sm:min-h-[4rem] flex items-center justify-center">
                          {name}, {currentQuestion.text.charAt(0).toLowerCase() + currentQuestion.text.slice(1)}
                        </CardDescription>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mt-2">
                        {currentQuestion.options.map((option) => (
                        <Button
                            key={option.text}
                            onClick={() => handleAnswer(option.score)}
                            variant="outline"
                            className="h-auto whitespace-normal text-sm text-center justify-center p-2 sm:p-3"
                        >
                            {option.text}
                        </Button>
                        ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </CardContent>
          </Card>
        )}
      </div>
    </>
  );
}
