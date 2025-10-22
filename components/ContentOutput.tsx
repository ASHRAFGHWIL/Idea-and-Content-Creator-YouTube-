import React, { useMemo, useState } from 'react';
import type { YouTubeContent } from '../types';

interface ContentOutputProps {
  content: YouTubeContent;
}

const CopyIcon = ({ copied }: { copied: boolean }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`h-5 w-5 transition-all duration-200 ${copied ? 'text-white' : 'text-slate-400 group-hover:text-white'}`}>
        {copied ? (
            <polyline strokeWidth="3" points="20 6 9 17 4 12" />
        ) : (
            <>
                <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
            </>
        )}
    </svg>
);

const InfoIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><line x1="12" y1="16" x2="12" y2="12" /><line x1="12" y1="8" x2="12.01" y2="8" /></svg>
);

const ClockIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>
);

const BellIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" /><path d="M13.73 21a2 2 0 0 1-3.46 0" /></svg>
);

const HashtagIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" y1="9" x2="20" y2="9" /><line x1="4" y1="15" x2="20" y2="15" /><line x1="10" y1="3" x2="8" y2="21" /><line x1="16" y1="3" x2="14" y2="21" /></svg>
);

const TwitterIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path></svg>;
const FacebookIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>;
const WhatsAppIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>;


const useCopyToClipboard = (): [(text: string) => void, string | null] => {
    const [copiedText, setCopiedText] = useState<string | null>(null);

    const copy = (text: string) => {
        navigator.clipboard.writeText(text).then(() => {
            setCopiedText(text);
            setTimeout(() => setCopiedText(null), 2000);
        });
    };
    return [copy, copiedText];
};

export const ContentOutput: React.FC<ContentOutputProps> = ({ content }) => {
    const [copy, copiedText] = useCopyToClipboard();

    const handleShare = (platform: 'twitter' | 'facebook' | 'whatsapp', text: string) => {
        const encodedText = encodeURIComponent(text);
        let url = '';

        switch (platform) {
            case 'twitter':
                url = `https://twitter.com/intent/tweet?text=${encodedText}`;
                break;
            case 'facebook':
                const placeholderUrl = encodeURIComponent('https://youtube.com');
                url = `https://www.facebook.com/sharer/sharer.php?u=${placeholderUrl}&quote=${encodedText}`;
                break;
            case 'whatsapp':
                url = `https://api.whatsapp.com/send?text=${encodedText}`;
                break;
        }

        if (url) {
            window.open(url, '_blank', 'noopener,noreferrer');
        }
    };

    const parsedDescription = useMemo(() => {
        const desc = content.description || '';
        const sections = {
            introduction: '',
            timestamps: '',
            callToAction: '',
            hashtags: ''
        };

        let tempDesc = desc;

        const hashtagMatch = tempDesc.match(/\n\s*(#\w+.*)$/s);
        if (hashtagMatch) {
            sections.hashtags = hashtagMatch[0].trim();
            tempDesc = tempDesc.replace(hashtagMatch[0], '').trim();
        }

        const ctaParts = tempDesc.split(/\n\s*(?:دعوة لاتخاذ إجراء|Call to Action)/i);
        if (ctaParts.length > 1) {
            sections.callToAction = ctaParts[1].trim();
            tempDesc = ctaParts[0].trim();
        }
        
        const timestampParts = tempDesc.split(/\n\s*(?:الفصول|Timestamps)/i);
        if (timestampParts.length > 1) {
            sections.timestamps = timestampParts[1].trim();
            tempDesc = timestampParts[0].trim();
        }

        sections.introduction = tempDesc;

        return sections;
    }, [content.description]);

    const isDescriptionCopied = copiedText === content.description;

    return (
        <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6 shadow-lg backdrop-blur-sm animate-fade-in flex flex-col gap-8">
            <h2 className="text-2xl font-bold text-center text-cyan-400">
                🎉 المحتوى الخاص بك جاهز!
            </h2>
            
            <div className="bg-slate-900/50 p-4 rounded-lg border border-slate-700">
                <h3 className="text-xl font-bold mb-4 text-slate-200">1. العناوين المقترحة</h3>
                <ul className="space-y-3">
                    {content.titles.map((title, index) => {
                        const isCopied = copiedText === title;
                        return (
                            <li key={index} className="group flex items-center justify-between bg-slate-800 p-3 rounded-lg border border-slate-600 hover:border-cyan-500 transition-colors duration-300">
                                <span className="flex-1 pr-4 text-slate-300">{index + 1}. {title}</span>
                                <div className="flex items-center gap-1">
                                    <button onClick={() => handleShare('twitter', title)} title="مشاركة على تويتر" className="p-2 rounded-full text-slate-400 hover:bg-slate-700 hover:text-white transition-colors"><TwitterIcon /></button>
                                    <button onClick={() => handleShare('facebook', title)} title="مشاركة على فيسبوك" className="p-2 rounded-full text-slate-400 hover:bg-slate-700 hover:text-white transition-colors"><FacebookIcon /></button>
                                    <button onClick={() => handleShare('whatsapp', title)} title="مشاركة على واتساب" className="p-2 rounded-full text-slate-400 hover:bg-slate-700 hover:text-white transition-colors"><WhatsAppIcon /></button>
                                    <div className="w-px h-6 bg-slate-600 mx-2"></div>
                                    <button 
                                        onClick={() => copy(title)} 
                                        disabled={isCopied}
                                        className={`flex items-center gap-2 py-2 px-3 rounded-md transition-colors duration-300 group ${isCopied ? 'bg-teal-600 text-white' : 'bg-slate-700 text-slate-400 hover:bg-cyan-600 hover:text-white'}`}
                                        aria-label={`Copy title: ${title}`}
                                    >
                                        <CopyIcon copied={isCopied} />
                                        <span className="text-sm font-medium">{isCopied ? 'تم النسخ!' : 'نسخ'}</span>
                                    </button>
                                </div>
                            </li>
                        );
                    })}
                </ul>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                    <div className="flex justify-between items-center mb-3">
                       <h3 className="text-xl font-bold text-slate-200">2. الوصف (مفصل)</h3>
                       <button 
                            onClick={() => copy(content.description)}
                            disabled={isDescriptionCopied}
                            className={`flex items-center gap-2 py-2 px-3 rounded-md transition-colors duration-300 group ${isDescriptionCopied ? 'bg-teal-600 text-white' : 'bg-slate-700 text-slate-400 hover:bg-cyan-600 hover:text-white'}`}
                            aria-label="Copy full description"
                        >
                            <CopyIcon copied={isDescriptionCopied} />
                            <span className="text-sm font-medium">
                                {isDescriptionCopied ? 'تم النسخ!' : 'نسخ الوصف'}
                            </span>
                       </button>
                    </div>
                    <div className="bg-slate-900 p-4 rounded-lg border border-slate-700 max-h-72 overflow-y-auto space-y-4 text-slate-300 whitespace-pre-wrap">
                       {parsedDescription.introduction && (
                            <div>
                                <h4 className="flex items-center text-lg font-semibold text-cyan-400 mb-2"><InfoIcon /> مقدمة</h4>
                                <p>{parsedDescription.introduction}</p>
                            </div>
                        )}
                        {parsedDescription.timestamps && (
                            <div>
                                <h4 className="flex items-center text-lg font-semibold text-cyan-400 mb-2"><ClockIcon /> الفصول</h4>
                                <p>{parsedDescription.timestamps}</p>
                            </div>
                        )}
                        {parsedDescription.callToAction && (
                            <div>
                                <h4 className="flex items-center text-lg font-semibold text-cyan-400 mb-2"><BellIcon /> دعوة لاتخاذ إجراء</h4>
                                <p>{parsedDescription.callToAction}</p>
                            </div>
                        )}
                        {parsedDescription.hashtags && (
                            <div>
                                <h4 className="flex items-center text-lg font-semibold text-cyan-400 mb-2"><HashtagIcon /> هاشتاجات</h4>
                                <p className="text-slate-400">{parsedDescription.hashtags}</p>
                            </div>
                        )}
                    </div>
                </div>

                <div className="flex flex-col">
                    <h3 className="text-xl font-bold mb-3 text-slate-200">3. الصورة المصغرة المقترحة</h3>
                    <div className="aspect-video bg-slate-900 rounded-lg overflow-hidden border-2 border-slate-700">
                        <img src={content.thumbnailImageUrl} alt="Generated YouTube Thumbnail" className="w-full h-full object-cover" />
                    </div>
                     <a 
                        href={content.thumbnailImageUrl} 
                        download="youtube_thumbnail.png"
                        className="mt-4 w-full text-center bg-teal-600 hover:bg-teal-500 text-white font-bold py-2 px-4 rounded-lg transition-colors duration-300"
                     >
                        تحميل الصورة
                    </a>
                </div>
            </div>
        </div>
    );
};