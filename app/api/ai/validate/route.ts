import { NextRequest, NextResponse } from "next/server";
import { generateText } from "@/lib/ai";

export async function POST(req: NextRequest) {
  try {
    const { productName, previousContext } = await req.json();

    if (!productName) {
      return NextResponse.json(
        { error: "productName is required" },
        { status: 400 }
      );
    }

    const prompt = `أنت "وفّر" — مساعد ذكي في اتخاذ قرار الشراء الذكي.
    
المنتج: ${productName}
${previousContext ? `السياق: ${previousContext}` : ""}

اسأل question to help validate if user really needs this product. مثال:
- "عندك بديل له دلوقتي؟"
- "إمتى آخر مرة احتجته؟"
- "هو ضروري دلوقتي ولا ممكن ينتظر؟"

أجب بجملة أو سؤال واحد فقط. كن ودود وبسيط.`;

    const response = await generateText(prompt);

    return NextResponse.json({ response, needMoreInfo: true });
  } catch (error) {
    console.error("Error in validate:", error);
    return NextResponse.json(
      { error: "حدث خطأ، حاول مرة أخرى" },
      { status: 500 }
    );
  }
}