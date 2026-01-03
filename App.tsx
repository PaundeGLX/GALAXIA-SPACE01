
import React, { useState } from 'react';
import { AppState } from './types.ts';
import { QUESTIONS, TRANSITIONS } from './constants.ts';
import Hero from './components/Hero.tsx';
import QuizStep from './components/QuizStep.tsx';
import IntermediateScreen from './components/IntermediateScreen.tsx';
import QuizResult from './components/QuizResult.tsx';

export default function App() {
  const [appState, setAppState] = useState<AppState>('hero');
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [transitionMessage, setTransitionMessage] = useState('');

  const handleStartQuiz = () => {
    setAppState('quiz');
    setCurrentStepIndex(0);
  };

  const handleAnswer = (answerId: string) => {
    const questionId = QUESTIONS[currentStepIndex].id;
    const transition = TRANSITIONS.find(t => t.afterQuestion === questionId);

    if (transition) {
      setTransitionMessage(transition.message);
      setAppState('transition');
      
      // Auto-advance after 2.5 seconds
      setTimeout(() => {
        if (currentStepIndex < QUESTIONS.length - 1) {
          setCurrentStepIndex(prev => prev + 1);
          setAppState('quiz');
        } else {
          setAppState('result');
        }
      }, 2500);
    } else {
      if (currentStepIndex < QUESTIONS.length - 1) {
        setCurrentStepIndex(prev => prev + 1);
      } else {
        setAppState('result');
      }
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center">
      <main className="w-full max-w-4xl px-4 py-8 md:py-16">
        {appState === 'hero' && <Hero onStart={handleStartQuiz} />}
        
        {appState === 'quiz' && (
          <QuizStep 
            question={QUESTIONS[currentStepIndex]} 
            currentIndex={currentStepIndex} 
            totalSteps={QUESTIONS.length}
            onSelect={handleAnswer} 
          />
        )}

        {appState === 'transition' && (
          <IntermediateScreen message={transitionMessage} />
        )}

        {appState === 'result' && (
          <QuizResult />
        )}
      </main>
      
      <footer className="mt-auto py-6 text-slate-400 text-sm w-full text-center border-t border-slate-200">
        © {new Date().getFullYear()} Finanças Práticas Moçambique
      </footer>
    </div>
  );
}
