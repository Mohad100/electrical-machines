import React, { useState, useCallback, useMemo } from 'react';
import Header from './components/Header';
import TopicSelector from './components/TopicSelector';
import ExplanationView from './components/ExplanationView';
import QuizView from './components/QuizView';
import type { ViewState, Topic } from './types';

type Theme = 'light' | 'dark';

const App: React.FC = () => {
  const [viewState, setViewState] = useState<ViewState>({ view: 'topicSelector', topic: null });
  const [theme, setTheme] = useState<Theme>('dark');

  const toggleTheme = useCallback(() => {
    setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
  }, []);

  const handleSelectTopic = useCallback((topic: Topic, mode: 'explain' | 'quiz') => {
    if (mode === 'explain') {
      setViewState({ view: 'explanation', topic });
    } else {
      setViewState({ view: 'quiz', topic });
    }
  }, []);
  
  const handleBack = useCallback(() => {
    setViewState({ view: 'topicSelector', topic: null });
  }, []);

  const renderContent = () => {
    const { view, topic } = viewState;
    switch (view) {
      case 'explanation':
        return <ExplanationView topic={topic!} onBack={handleBack} />;
      case 'quiz':
        // Pass the static quiz content to the QuizView
        return <QuizView topic={topic!} questions={topic!.quizContent} onBack={handleBack} />;
      case 'topicSelector':
      default:
        return <TopicSelector onSelectTopic={handleSelectTopic} />;
    }
  };

  const appClasses = useMemo(() => `min-h-screen font-sans ${theme}`, [theme]);

  return (
    <div className={appClasses}>
      <Header onToggleTheme={toggleTheme} theme={theme} />
      <main className="container mx-auto px-4 py-8">
        {renderContent()}
      </main>
      <footer className="text-center py-4 text-slate-600 dark:text-slate-400 text-sm">
        <p>An Interactive Learning Tool for Electrical Machines</p>
      </footer>
    </div>
  );
};

export default App;
