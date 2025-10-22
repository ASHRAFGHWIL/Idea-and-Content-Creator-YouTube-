import { GoogleGenAI, Type } from "@google/genai";
import type { YouTubeContent, AspectRatio, TagWithVolume } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

async function generateTextContent(idea: string, numTitles: number): Promise<{ titles: string[]; description: string; thumbnailPrompt: string; tags: TagWithVolume[]; adCopy: string; hashtags: string[]; }> {
    const textResponseSchema = {
        type: Type.OBJECT,
        properties: {
            titles: {
                type: Type.ARRAY,
                description: `${numTitles} عناوين جذابة ومناسبة ليوتيوب باللغة العربية.`,
                items: { type: Type.STRING }
            },
            description: {
                type: Type.STRING,
                description: "وصف فيديو يوتيوب مفصل ومتوافق مع SEO باللغة العربية. يجب أن يحتوي على: 1. مقدمة جذابة. 2. قائمة بالفصول الزمنية (timestamps) مع مواضيعها (مثال: 00:00 مقدمة). 3. دعوة واضحة لاتخاذ إجراء (Call-to-action) مثل الاشتراك أو الإعجاب."
            },
            thumbnailPrompt: {
                type: Type.STRING,
                description: "A short, visually descriptive prompt in English for an AI image generator to create a YouTube thumbnail. Describe a dynamic and eye-catching scene. For example: 'Hyper-realistic digital art of an astronaut discovering a glowing alien jungle, vibrant colors, cinematic lighting'."
            },
            tags: {
                type: Type.ARRAY,
                description: "قائمة من 10 إلى 15 كلمة مفتاحية (tags) باللغة العربية، مع تقدير لحجم البحث لكل منها ('مرتفع'، 'متوسط'، 'منخفض').",
                items: {
                    type: Type.OBJECT,
                    properties: {
                        tag: { type: Type.STRING, description: "الكلمة المفتاحية." },
                        volume: { type: Type.STRING, description: "حجم البحث المقدر: 'مرتفع' أو 'متوسط' أو 'منخفض'." }
                    },
                    required: ["tag", "volume"]
                }
            },
            adCopy: {
                type: Type.STRING,
                description: "نص إعلاني قصير وجذاب (حوالي 15-25 كلمة) باللغة العربية، مصمم للترويج للفيديو على وسائل التواصل الاجتماعي."
            },
            hashtags: {
                type: Type.ARRAY,
                description: "قائمة من 3 إلى 5 هاشتاجات شائعة وذات صلة باللغة العربية، بدون علامة #.",
                items: { type: Type.STRING }
            }
        },
        required: ["titles", "description", "thumbnailPrompt", "tags", "adCopy", "hashtags"]
    };
    
    const prompt = `
أنت خبير في إنشاء محتوى يوتيوب. بالنظر إلى فكرة الفيديو التالية، قم بإنشاء المحتوى المطلوب بتنسيق JSON.
فكرة الفيديو: "${idea}"
المطلوب:
1.  ${numTitles} عناوين جذابة ومثيرة للفضول باللغة العربية.
2.  وصف فيديو مفصل ومحسن لمحركات البحث (SEO) باللغة العربية. يجب أن يكون منظمًا كالتالي:
    - مقدمة قصيرة وجذابة.
    - قسم بعنوان "الفصول" أو "Timestamps" يحتوي على 3-5 فصول زمنية مقترحة مع مواضيعها (استخدم 00:00 كبداية).
    - قسم "دعوة لاتخاذ إجراء" (Call-to-action) يشجع المشاهدين على الإعجاب بالفيديو، الاشتراك في القناة، وتفعيل الجرس.
3.  وصف قصير باللغة الإنجليزية لإنشاء صورة مصغرة باستخدام الذكاء الاصطناعي، يجب أن يكون الوصف بصريًا وجذابًا.
4.  قائمة من 10 إلى 15 كلمة مفتاحية (tags) باللغة العربية. لكل كلمة، قم بتقدير حجم البحث عليها في يوتيوب وصنّفها كـ "مرتفع" أو "متوسط" أو "منخفض".
5.  نص إعلاني قصير وجذاب (حوالي 15-25 كلمة) باللغة العربية، مصمم للترويج للفيديو على منصات مثل تويتر وفيسبوك.
6.  قائمة من 3 إلى 5 هاشتاجات شائعة وذات صلة باللغة العربية (بدون علامة #).
`;

    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            responseSchema: textResponseSchema,
        },
    });

    const parsedResponse = JSON.parse(response.text);
    return parsedResponse;
}

async function generateThumbnail(prompt: string, aspectRatio: AspectRatio): Promise<string> {
    const response = await ai.models.generateImages({
        model: 'imagen-4.0-generate-001',
        prompt: `${prompt}, YouTube thumbnail style, cinematic lighting, vibrant colors, high contrast, high detail, 8k, photorealistic`,
        config: {
            numberOfImages: 1,
            aspectRatio: aspectRatio,
            outputMimeType: 'image/png',
        },
    });

    const base64ImageBytes = response.generatedImages[0].image.imageBytes;
    return `data:image/png;base64,${base64ImageBytes}`;
}

export const generateYouTubeContent = async (idea: string, numTitles: number, aspectRatio: AspectRatio): Promise<YouTubeContent> => {
    try {
        const textContent = await generateTextContent(idea, numTitles);
        const thumbnailUrl = await generateThumbnail(textContent.thumbnailPrompt, aspectRatio);

        return {
            titles: textContent.titles,
            description: textContent.description,
            thumbnailImageUrl: thumbnailUrl,
            thumbnailPrompt: textContent.thumbnailPrompt,
            tags: textContent.tags,
            adCopy: textContent.adCopy,
            hashtags: textContent.hashtags,
        };
    } catch (error) {
        console.error("Error generating content with Gemini:", error);
        throw new Error("Failed to generate content from Gemini API.");
    }
};