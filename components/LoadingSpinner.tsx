import React from 'react';

export const LoadingSpinner: React.FC = () => {
    const messages = [
        "جاري استحضار الأفكار الإبداعية...",
        "نقوم بصياغة عناوين لا تقاوم...",
        "نحسن الوصف لمحركات البحث...",
        "نرسم لك صورة مصغرة فريدة...",
        "لحظات قليلة ويكون كل شيء جاهزًا!"
    ];

    const [message, setMessage] = React.useState(messages[0]);

    React.useEffect(() => {
        let index = 0;
        const interval = setInterval(() => {
            index = (index + 1) % messages.length;
            setMessage(messages[index]);
        }, 2500);
        return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    return (
        <div className="flex flex-col items-center justify-center bg-slate-800/50 border border-slate-700 rounded-xl p-8 shadow-lg backdrop-blur-sm text-center">
            <div className="w-16 h-16 border-4 border-t-cyan-400 border-r-cyan-400 border-b-slate-600 border-l-slate-600 rounded-full animate-spin mb-4"></div>
            <p className="text-lg font-semibold text-slate-200 transition-opacity duration-500">{message}</p>
        </div>
    );
};
