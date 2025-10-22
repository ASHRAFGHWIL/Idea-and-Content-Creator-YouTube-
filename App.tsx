import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { IdeaInput } from './components/IdeaInput';
import { ContentOutput } from './components/ContentOutput';
import { LoadingSpinner } from './components/LoadingSpinner';
import { Footer } from './components/Footer';
import { generateYouTubeContent } from './services/geminiService';
import type { YouTubeContent, AspectRatio } from './types';

const App: React.FC = () => {
  const [idea, setIdea] = useState<string>('');
  const [numTitles, setNumTitles] = useState<number>(5);
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>('16:9');
  const [generatedContent, setGeneratedContent] = useState<YouTubeContent | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = useCallback(async () => {
    if (!idea.trim()) {
      setError('الرجاء إدخال فكرة أولاً.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setGeneratedContent(null);

    try {
      const content = await generateYouTubeContent(idea, numTitles, aspectRatio);
      setGeneratedContent(content);
    } catch (err) {
      console.error(err);
      setError('حدث خطأ أثناء إنشاء المحتوى. يرجى المحاولة مرة أخرى.');
    } finally {
      setIsLoading(false);
    }
  }, [idea, numTitles, aspectRatio]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-between p-4 md:p-8 bg-slate-900">
      <div className="w-full max-w-4xl mx-auto flex flex-col gap-8">
        <Header />
        <main className="flex flex-col gap-8">
          <IdeaInput
            idea={idea}
            setIdea={setIdea}
            onGenerate={handleGenerate}
            isLoading={isLoading}
            numTitles={numTitles}
            setNumTitles={setNumTitles}
            aspectRatio={aspectRatio}
            setAspectRatio={setAspectRatio}
            hasGenerated={generatedContent !== null}
          />
          {error && (
            <div className="bg-red-900/50 border border-red-700 text-red-300 px-4 py-3 rounded-lg text-center">
              <p>{error}</p>
            </div>
          )}
          {isLoading && <LoadingSpinner />}
          {generatedContent && !isLoading && (
            <ContentOutput content={generatedContent} />
          )}
        </main>
      </div>
      <Footer />
    </div>
  );
};

export default App;
