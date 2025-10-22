import React from 'react';
import type { AspectRatio } from '../types';

interface IdeaInputProps {
  idea: string;
  setIdea: (idea: string) => void;
  onGenerate: () => void;
  isLoading: boolean;
  numTitles: number;
  setNumTitles: (num: number) => void;
  aspectRatio: AspectRatio;
  setAspectRatio: (ratio: AspectRatio) => void;
  hasGenerated: boolean;
}

const GenerateIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 ml-2">
        <path d="M15.2 2.8A2 2 0 0 0 14 2H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2v-2" />
        <path d="m18.5 7-3 3 3 3" />
        <path d="M22 10h-6.5" />
    </svg>
);

const RetryIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 ml-2">
        <path d="M1 4v6h6"/>
        <path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/>
    </svg>
);


export const IdeaInput: React.FC<IdeaInputProps> = ({ idea, setIdea, onGenerate, isLoading, numTitles, setNumTitles, aspectRatio, setAspectRatio, hasGenerated }) => {
  const aspectRatios: AspectRatio[] = ['16:9', '9:16', '4:3', '1:1'];

  return (
    <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6 shadow-lg backdrop-blur-sm">
      <label htmlFor="idea-input" className="block text-xl font-bold mb-3 text-cyan-400">
        1. أدخل فكرة الفيديو
      </label>
      <textarea
        id="idea-input"
        value={idea}
        onChange={(e) => setIdea(e.target.value)}
        placeholder="مثال: كيف تبدأ قناة يوتيوب ناجحة في مجال الطبخ"
        className="w-full h-28 p-4 bg-slate-900 border border-slate-600 rounded-lg text-slate-200 focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-all duration-300 resize-none"
        disabled={isLoading}
      />
      <div className="mt-4">
        <label htmlFor="num-titles-slider" className="block text-lg font-medium mb-2 text-slate-300">
          عدد العناوين المقترحة: <span className="font-bold text-cyan-400">{numTitles}</span>
        </label>
        <input
          id="num-titles-slider"
          type="range"
          min="1"
          max="5"
          value={numTitles}
          onChange={(e) => setNumTitles(Number(e.target.value))}
          disabled={isLoading}
          className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-cyan-500"
        />
      </div>
      <div className="mt-4">
        <label className="block text-lg font-medium mb-3 text-slate-300">
          أبعاد الصورة المصغرة
        </label>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
          {aspectRatios.map((ratio) => (
            <button
              key={ratio}
              onClick={() => setAspectRatio(ratio)}
              disabled={isLoading}
              className={`py-2 px-4 rounded-lg font-mono font-bold text-center transition-colors duration-300 disabled:cursor-not-allowed ${
                aspectRatio === ratio
                  ? 'bg-cyan-600 text-white ring-2 ring-cyan-400'
                  : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
              }`}
            >
              {ratio}
            </button>
          ))}
        </div>
      </div>
      <div className="mt-6 flex w-full items-center gap-4">
        <button
          onClick={onGenerate}
          disabled={isLoading}
          className="flex-grow flex items-center justify-center bg-cyan-600 hover:bg-cyan-500 disabled:bg-slate-600 disabled:cursor-not-allowed text-white font-bold py-3 px-6 rounded-lg transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-cyan-400/50"
        >
          {isLoading ? (
            <>
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              جاري الإنشاء...
            </>
          ) : (
            <>
              <GenerateIcon />
              {hasGenerated ? 'إنشاء نسخة جديدة' : 'أنشئ المحتوى'}
            </>
          )}
        </button>
        {hasGenerated && !isLoading && (
            <button
              onClick={onGenerate}
              className="flex-shrink-0 flex items-center justify-center bg-slate-700 hover:bg-slate-600 text-white font-bold py-3 px-6 rounded-lg transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-slate-500/50"
            >
                <RetryIcon />
                محاولة أخرى
            </button>
        )}
      </div>
    </div>
  );
};