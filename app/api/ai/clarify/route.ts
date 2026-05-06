import { NextRequest, NextResponse } from "next/server";
import { generateText } from "@/lib/ai";

export async function POST(req: NextRequest) {
  try {
    const { userInput, context } = await req.json();

    if (!userInput) {
      return NextResponse.json(
        { error: "userInput is required" },
        { status: 400 }
      );
    }

    const prompt = `أنت "وفّر" — مساعد ذكي متخصص في مساعدة المستخدم على الشراء الذكي.
    
المستخدم يريد شراء: ${userInput}
${context ? `السياق السابق: ${context}` : ""}

إذا كان اسم المنتج غامض أو له أكثر من معنى (مثل: "رام"، "آيفون"، "سامسونج")، اسأل للتأكد بطريقة ودودة.
إذا كان واضح، قل أن الأداة ستبدأ في اتخاذ قرار الشراء.

أجب بجملة أو جملتين قصيرتين بالعربي الفصحي.`;

    const response = await generateText(prompt);

    return NextResponse.json({ response });
  } catch (error) {
    console.error("Error in clarify:", error);
    return NextResponse.json(
      { error: "حدث خطأ، حاول مرة أخرى" },
      { status: 500 }
    );
  }
}