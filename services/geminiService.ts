import { GoogleGenAI, Type } from "@google/genai";
import type { YouTubeContent } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

async function generateTextContent(idea: string, numTitles: number): Promise<{ titles: string[]; description: string; thumbnailPrompt: string; }> {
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
                description: "وصف فيديو يوتيوب مفصل ومتوافق مع SEO باللغة العربية. يجب أن يحتوي على: 1. مقدمة جذابة. 2. قائمة بالفصول الزمنية (timestamps) مع مواضيعها (مثال: 00:00 مقدمة). 3. دعوة واضحة لاتخاذ إجراء (Call-to-action) مثل الاشتراك أو الإعجاب. 4. هاشتاجات ذات صلة."
            },
            thumbnailPrompt: {
                type: Type.STRING,
                description: "A short, visually descriptive prompt in English for an AI image generator to create a YouTube thumbnail. Describe a dynamic and eye-catching scene. For example: 'Hyper-realistic digital art of an astronaut discovering a glowing alien jungle, vibrant colors, cinematic lighting'."
            }
        },
        required: ["titles", "description", "thumbnailPrompt"]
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
    - قسم أخير يحتوي على 3-5 هاشتاجات ذات صلة.
3.  وصف قصير باللغة الإنجليزية لإنشاء صورة مصغرة باستخدام الذكاء الاصطناعي، يجب أن يكون الوصف بصريًا وجذابًا.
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

async function generateThumbnail(prompt: string): Promise<string> {
    const response = await ai.models.generateImages({
        model: 'imagen-4.0-generate-001',
        prompt: `${prompt}, YouTube thumbnail style, cinematic lighting, vibrant colors, high contrast, high detail, 8k, photorealistic`,
        config: {
            numberOfImages: 1,
            aspectRatio: '16:9',
            outputMimeType: 'image/png',
        },
    });

    const base64ImageBytes = response.generatedImages[0].image.imageBytes;
    return `data:image/png;base64,${base64ImageBytes}`;
}

export const generateYouTubeContent = async (idea: string, numTitles: number): Promise<YouTubeContent> => {
    try {
        const textContent = await generateTextContent(idea, numTitles);
        const thumbnailUrl = await generateThumbnail(textContent.thumbnailPrompt);

        return {
            titles: textContent.titles,
            description: textContent.description,
            thumbnailImageUrl: thumbnailUrl
        };
    } catch (error) {
        console.error("Error generating content with Gemini:", error);
        throw new Error("Failed to generate content from Gemini API.");
    }
};