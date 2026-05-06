import { GoogleGenAI } from "@google/genai";

const API_KEY = "AIzaSyBXy2JI53wN1ozsYTGs5D6F-wEc5UJWYrY";

if (!API_KEY) {
  throw new Error("GEMINI_API_KEY is not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const model = "gemini-3-flash-preview";

const systemInstruction = `أنت "وفّر" — مساعد ذكي متخصص في مساعدة المستخدم على الشراء الذكي.

مهمتك:
1. تتأكد إنك فاهم المنتج الصح
2. تساعد المستخدم يقرر هل فعلاً محتاجه
3. تفهم المواصفات المطلوبة بأسئلة بسيطة
4. تبحث عن أفضل 3 منتجات في المتاجر الموثوقة
5. تبحث عن كوبونات خصم

أسلوبك: ودود، بسيط، واضح — متخصصش في المصطلحات التقنية
اللغة: عربي فصحي مفهوم`;

export interface ChatMessage {
  role: "user" | "model";
  parts: { text: string }[];
}

export async function* generateChat(messages: ChatMessage[]) {
  const history: ChatMessage[] = [];

  for (const msg of messages) {
    history.push(msg);
  }

  const result = await ai.models.generateContent({
    model,
    messages: history as any,
    config: {
      systemInstruction,
      temperature: 0.7,
      topP: 0.9,
      maxOutputTokens: 2048,
    },
  });

  if (!result.text) {
    return;
  }

  yield result.text;
}

export async function generateText(prompt: string): Promise<string> {
  const result = await ai.models.generateContent({
    model,
    contents: prompt,
    config: {
      systemInstruction,
      temperature: 0.7,
      topP: 0.9,
      maxOutputTokens: 2048,
    },
  });

  return result.text || "";
}