import React from 'react';

const LogoIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-cyan-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2a10 10 0 1 0 10 10" />
        <path d="M12 2a10 10 0 0 1 10 10" />
        <path d="M12 2v20" />
        <path d="M22 12H2" />
        <path d="M12 2a10 10 0 0 0-4.95 1.4" />
        <path d="M12 22a10 10 0 0 1-4.95-1.4" />
        <path d="m15.5 15.5-3 3-3-3" />
        <path d="M12 18.5V2" />
    </svg>
);


export const Header: React.FC = () => {
  return (
    <header className="text-center">
      <div className="flex justify-center items-center gap-4 mb-2">
        <LogoIcon />
        <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-cyan-400 to-teal-500 text-transparent bg-clip-text">
          صانع الأفكار والمحتوى
        </h1>
      </div>
      <p className="text-lg text-slate-400">
        حوّل فكرتك إلى محتوى جاهز للنشر على يوتيوب بنقرة واحدة.
      </p>
    </header>
  );
};
