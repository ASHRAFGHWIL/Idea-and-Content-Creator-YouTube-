import React, { useMemo, useState } from 'react';
import type { YouTubeContent, TagVolume, TagWithVolume } from '../types';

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

const TitleIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="8" y1="6" x2="21" y2="6" />
        <line x1="8" y1="12" x2="21" y2="12" />
        <line x1="8" y1="18" x2="21" y2="18" />
        <line x1="3" y1="6" x2="3.01" y2="6" />
        <line x1="3" y1="12" x2="3.01" y2="12" />
        <line x1="3" y1="18" x2="3.01" y2="18" />
    </svg>
);

const TagIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2H2v10l9.29 9.29c.94.94 2.48.94 3.42 0l6.58-6.58c.94-.94.94-2.48 0-3.42L12 2z"></path>
        <circle cx="7" cy="7" r="1.5"></circle>
    </svg>
);

const DescriptionIcon = () => (
     <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
        <polyline points="14 2 14 8 20 8"></polyline>
        <line x1="16" y1="13" x2="8" y2="13"></line>
        <line x1="16" y1="17" x2="8" y2="17"></line>
        <polyline points="10 9 9 9 8 9"></polyline>
    </svg>
);

const ImageIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
        <circle cx="8.5" cy="8.5" r="1.5"></circle>
        <polyline points="21 15 16 10 5 21"></polyline>
    </svg>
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

const BullhornIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 11h2a1 1 0 0 1 1 1v1a1 1 0 0 1-1 1H3z" />
      <path d="M7 7l4 4-4 4" />
      <path d="M13 5h8" />
      <path d="M13 19h8" />
      <path d="M13 9h5" />
      <path d="M13 15h5" />
    </svg>
);

const LightbulbIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M15.09 16.05A6.47 6.47 0 0 1 12 20a6.47 6.47 0 0 1-3.09-3.95" />
        <path d="M12 20v2" />
        <path d="M8.5 12.5a4.5 4.5 0 1 1 7 0" />
        <path d="M12 2a4 4 0 0 0-4 4v2.5" />
        <path d="M12 2a4 4 0 0 1 4 4v2.5" />
    </svg>
);

const QuoteIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
       <path d="M3 21c3 0 7-1 7-8V5c0-1.25-.75-2-2-2H4c-1.25 0-2 .75-2 2v6c0 7 4 8 8 8Z"></path>
       <path d="M14 21c3 0 7-1 7-8V5c0-1.25-.75-2-2-2h-4c-1.25 0-2 .75-2 2v6c0 7 4 8 8 8Z"></path>
    </svg>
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

const TagVolumeIndicator: React.FC<{ volume: TagVolume }> = ({ volume }) => {
    const volumeStyles: Record<TagVolume, string> = {
        'مرتفع': 'bg-red-900/50 text-red-300 border-red-700',
        'متوسط': 'bg-green-900/50 text-green-300 border-green-700',
        'منخفض': 'bg-yellow-900/50 text-yellow-300 border-yellow-700',
    };
    
    return (
        <span className={`text-xs font-bold px-2.5 py-1 rounded-full border ${volumeStyles[volume] || 'bg-slate-700'}`}>
            {volume}
        </span>
    );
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
            callToAction: ''
        };

        let tempDesc = desc;
        
        const ctaParts = tempDesc.split(/\n\s*(?:دعوة لاتخاذ إجراء|Call to Action)/i);
        if (ctaParts.length > 1) {
            sections.callToAction = ctaParts[1].trim();
            tempDesc = ctaParts[0].trim();
        }
        
        const timestampParts = tempDesc.split(/\n\s*(?:الفصول الزمنية|الفصول|Timestamps)/i);
        if (timestampParts.length > 1) {
            sections.timestamps = timestampParts[1].trim();
            tempDesc = timestampParts[0].trim();
        }

        sections.introduction = tempDesc.trim();

        return sections;
    }, [content.description]);

    const isDescriptionCopied = copiedText === content.description;
    const allTags = useMemo(() => (content.tags || []).map(t => t.tag).join(', '), [content.tags]);
    const areTagsCopied = copiedText === allTags;
    const allHashtags = useMemo(() => (content.hashtags || []).map(h => `#${h.replace(/^#/, '')}`).join(' '), [content.hashtags]);
    const areHashtagsCopied = copiedText === allHashtags;
    const isAdCopyCopied = copiedText === content.adCopy;
    const isThumbnailPromptCopied = copiedText === content.thumbnailPrompt;


    return (
        <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6 shadow-lg backdrop-blur-sm animate-fade-in flex flex-col gap-8">
            <h2 className="text-2xl font-bold text-center text-cyan-400">
                🎉 المحتوى الخاص بك جاهز!
            </h2>
            
            <div className="bg-slate-900/50 p-4 rounded-lg border border-slate-700">
                <h3 className="flex items-center text-xl font-bold mb-4 text-slate-200"><TitleIcon />1. العناوين المقترحة</h3>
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

            <div className="bg-slate-900/50 p-4 rounded-lg border border-slate-700">
                <div className="flex justify-between items-center mb-4">
                    <h3 className="flex items-center text-xl font-bold text-slate-200">
                        <BullhornIcon />
                        2. النص الإعلاني المقترح
                    </h3>
                    <button 
                        onClick={() => copy(content.adCopy)}
                        disabled={isAdCopyCopied}
                        className={`flex items-center gap-2 py-2 px-3 rounded-md transition-colors duration-300 group ${isAdCopyCopied ? 'bg-teal-600 text-white' : 'bg-slate-700 text-slate-400 hover:bg-cyan-600 hover:text-white'}`}
                        aria-label="Copy ad copy"
                    >
                        <CopyIcon copied={isAdCopyCopied} />
                        <span className="text-sm font-medium">
                            {isAdCopyCopied ? 'تم النسخ!' : 'نسخ النص'}
                        </span>
                    </button>
                </div>
                <blockquote className="text-slate-300 bg-slate-800 p-4 rounded-md border-l-4 border-cyan-500 italic">
                    {content.adCopy}
                </blockquote>
                <p className="text-xs text-slate-500 mt-3">
                    مثالي لمشاركته على تويتر، فيسبوك، أو أي منصة تواصل اجتماعي لجذب المشاهدين.
                </p>
            </div>
            
            <div className="bg-slate-900/50 p-4 rounded-lg border border-slate-700">
                <div className="flex justify-between items-center mb-4">
                    <h3 className="flex items-center text-xl font-bold text-slate-200"><TagIcon /> 3. الكلمات المفتاحية (Tags)</h3>
                    <button 
                        onClick={() => copy(allTags)}
                        disabled={areTagsCopied}
                        className={`flex items-center gap-2 py-2 px-3 rounded-md transition-colors duration-300 group ${areTagsCopied ? 'bg-teal-600 text-white' : 'bg-slate-700 text-slate-400 hover:bg-cyan-600 hover:text-white'}`}
                        aria-label="Copy all tags"
                    >
                        <CopyIcon copied={areTagsCopied} />
                        <span className="text-sm font-medium">
                            {areTagsCopied ? 'تم النسخ!' : 'نسخ الكل'}
                        </span>
                    </button>
                </div>
                <div className="flex flex-wrap gap-3" aria-label="List of SEO tags">
                    {(content.tags || []).map((tagData, index) => (
                        <div key={index} className="flex items-center gap-2 bg-slate-800 border border-slate-700 p-1.5 rounded-lg">
                            <span className="text-cyan-300 text-sm font-medium px-1">
                                {tagData.tag}
                            </span>
                            <TagVolumeIndicator volume={tagData.volume} />
                        </div>
                    ))}
                </div>
                <p className="text-xs text-slate-500 mt-3">
                    مُحسّنة لتحسين محركات البحث (SEO). انسخها وألصقها في حقل الكلمات المفتاحية في يوتيوب.
                </p>
            </div>

            <div className="bg-slate-900/50 p-4 rounded-lg border border-slate-700">
                <div className="flex justify-between items-center mb-4">
                    <h3 className="flex items-center text-xl font-bold text-slate-200"><HashtagIcon /> 4. الهاشتاجات المقترحة</h3>
                    <button 
                        onClick={() => copy(allHashtags)}
                        disabled={areHashtagsCopied}
                        className={`flex items-center gap-2 py-2 px-3 rounded-md transition-colors duration-300 group ${areHashtagsCopied ? 'bg-teal-600 text-white' : 'bg-slate-700 text-slate-400 hover:bg-cyan-600 hover:text-white'}`}
                        aria-label="Copy all hashtags"
                    >
                        <CopyIcon copied={areHashtagsCopied} />
                        <span className="text-sm font-medium">
                            {areHashtagsCopied ? 'تم النسخ!' : 'نسخ الكل'}
                        </span>
                    </button>
                </div>
                <div className="flex flex-wrap gap-2" aria-label="List of suggested hashtags">
                    {(content.hashtags || []).map((tag, index) => (
                        <span key={index} className="bg-slate-700 text-teal-300 text-sm font-medium px-3 py-1 rounded-full">
                            #{tag}
                        </span>
                    ))}
                </div>
                <p className="text-xs text-slate-500 mt-3">
                    استخدمها في وصف الفيديو أو في منشوراتك على وسائل التواصل الاجتماعي لزيادة الانتشار.
                </p>
            </div>

            <div className="bg-cyan-900/20 p-4 rounded-lg border border-cyan-800/50">
                <h3 className="flex items-center text-xl font-bold mb-4 text-slate-200">
                    <LightbulbIcon />
                    5. نصائح إضافية لتحسين SEO
                </h3>
                <ul className="space-y-4 text-slate-300">
                    <li className="flex items-start gap-3">
                        <span className="text-cyan-400 font-bold mt-1">✓</span>
                        <div>
                            <strong className="font-semibold text-slate-100">استخدم الكلمة المفتاحية في العنوان:</strong>
                            <p className="text-sm text-slate-400">اختر عنوانًا يتضمن الكلمة الأساسية لفكرتك. هذا يساعد خوارزميات يوتيوب على فهم محتوى الفيديو بسرعة وعرضه للجمهور المناسب.</p>
                        </div>
                    </li>
                    <li className="flex items-start gap-3">
                        <span className="text-cyan-400 font-bold mt-1">✓</span>
                        <div>
                            <strong className="font-semibold text-slate-100">اذكر الكلمات المفتاحية صوتيًا:</strong>
                            <p className="text-sm text-slate-400">حاول ذكر أهم الكلمات المفتاحية من الوصف والعلامات في الدقائق الأولى من الفيديو. يوتيوب يقوم بتحليل الصوت وهذا يعزز فهمه لموضوعك.</p>
                        </div>
                    </li>
                    <li className="flex items-start gap-3">
                        <span className="text-cyan-400 font-bold mt-1">✓</span>
                        <div>
                            <strong className="font-semibold text-slate-100">تسمية ملف الصورة المصغرة:</strong>
                            <p className="text-sm text-slate-400">قبل رفع الصورة المصغرة، أعد تسمية الملف ليتضمن كلمتك المفتاحية الرئيسية (مثال: `how-to-start-youtube.png`). هذا يساعد في ظهور صورتك في نتائج بحث الصور.</p>
                        </div>
                    </li>
                    <li className="flex items-start gap-3">
                        <span className="text-cyan-400 font-bold mt-1">✓</span>
                        <div>
                            <strong className="font-semibold text-slate-100">تثبيت تعليق تفاعلي:</strong>
                            <p className="text-sm text-slate-400">بعد نشر الفيديو، اكتب تعليقًا يحتوي على سؤال يشجع على النقاش وقم بتثبيته. التفاعل المرتفع (تعليقات، إعجابات) هو إشارة قوية لخوارزميات يوتيوب.</p>
                        </div>
                    </li>
                </ul>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                    <div className="flex justify-between items-center mb-3">
                       <h3 className="flex items-center text-xl font-bold text-slate-200"><DescriptionIcon />6. الوصف (مفصل)</h3>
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
                    <div className="bg-slate-900 p-4 rounded-lg border border-slate-700 max-h-72 overflow-y-auto space-y-4 text-slate-300">
                       {parsedDescription.introduction && (
                            <div className="space-y-2">
                                <h4 className="flex items-center text-lg font-semibold text-cyan-400"><LightbulbIcon /> مقدمة</h4>
                                <p className="whitespace-pre-wrap">{parsedDescription.introduction}</p>
                            </div>
                        )}
                        {parsedDescription.timestamps && (
                            <div className="space-y-2">
                                <h4 className="flex items-center text-lg font-semibold text-cyan-400"><ClockIcon /> الفصول</h4>
                                <p className="whitespace-pre-wrap">{parsedDescription.timestamps}</p>
                            </div>
                        )}
                        {parsedDescription.callToAction && (
                            <div className="space-y-2">
                                <h4 className="flex items-center text-lg font-semibold text-cyan-400"><BellIcon /> دعوة لاتخاذ إجراء</h4>
                                <p className="whitespace-pre-wrap">{parsedDescription.callToAction}</p>
                            </div>
                        )}
                    </div>
                </div>

                <div className="flex flex-col gap-4">
                    <h3 className="flex items-center text-xl font-bold text-slate-200"><ImageIcon />7. الصورة المصغرة المقترحة</h3>
                    <div className="bg-slate-900 p-4 rounded-lg border border-slate-700">
                        <div className="flex justify-between items-center mb-2">
                            <h4 className="flex items-center text-lg font-semibold text-slate-200">
                                <QuoteIcon />
                                وصف الصورة (Prompt)
                            </h4>
                            <button 
                                onClick={() => copy(content.thumbnailPrompt)}
                                disabled={isThumbnailPromptCopied}
                                className={`flex items-center gap-2 py-2 px-3 rounded-md transition-colors duration-300 group ${isThumbnailPromptCopied ? 'bg-teal-600 text-white' : 'bg-slate-700 text-slate-400 hover:bg-cyan-600 hover:text-white'}`}
                                aria-label="Copy thumbnail prompt"
                            >
                                <CopyIcon copied={isThumbnailPromptCopied} />
                                <span className="text-sm font-medium">
                                    {isThumbnailPromptCopied ? 'تم النسخ!' : 'نسخ النص'}
                                </span>
                            </button>
                        </div>
                        <p className="text-slate-300 font-mono text-sm bg-slate-800 p-3 rounded-md break-words">{content.thumbnailPrompt}</p>
                        <p className="text-xs text-slate-500 mt-3">
                            هذا هو النص الإنجليزي الذي تم استخدامه لإنشاء الصورة. يمكنك استخدامه مع مولدات الصور بالذكاء الاصطناعي الأخرى.
                        </p>
                    </div>
                    <div className="aspect-video bg-slate-900 rounded-lg overflow-hidden border-2 border-slate-700">
                        <img src={content.thumbnailImageUrl} alt="Generated YouTube Thumbnail" className="w-full h-full object-cover" />
                    </div>
                     <a 
                        href={content.thumbnailImageUrl} 
                        download="youtube_thumbnail.png"
                        className="w-full text-center bg-teal-600 hover:bg-teal-500 text-white font-bold py-2 px-4 rounded-lg transition-colors duration-300"
                     >
                        تحميل الصورة
                    </a>
                </div>
            </div>
        </div>
    );
};