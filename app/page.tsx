"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Hero from "./components/Hero";
import ChatBubble from "./components/ChatBubble";
import ProductCard from "./components/ProductCard";
import CouponCard from "./components/CouponCard";
import SavingsSummary from "./components/SavingsSummary";
import LoadingState from "./components/LoadingState";
import { Step, ChatMessage, Product, Coupon } from "@/lib/types";

const DEFAULT_PRODUCTS: Product[] = [
  { rank: 1, name: "Lenovo IdeaPad 3", price: "8,500", store: "نون مصر", url: "https://noon.com/ar-eg", rating: 4.5 },
  { rank: 2, name: "Lenovo IdeaPad 3", price: "8,900", store: "جوميا", url: "https://jumia.com.eg", rating: 4.3 },
  { rank: 3, name: "Lenovo IdeaPad 3", price: "9,200", store: "2B", url: "https://2b.com.eg", rating: 4.1 },
];

const DEFAULT_COUPONS: Coupon[] = [
  { store: "نون مصر", discount: 10, code: "NOON10", expires: "2026-05-31" },
  { store: "جوميا", discount: 15, code: "JUMIA15", expires: "2026-06-15" },
];

export default function Home() {
  const [currentStep, setCurrentStep] = useState<Step>("landing");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [productName, setProductName] = useState("");
  const [productSpecs, setProductSpecs] = useState("");
  const [products, setProducts] = useState<Product[]>([]);
  const [coupons, setCoupons] = useState<Coupon[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [userInput, setUserInput] = useState("");
  const chatContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [messages]);

  const addMessage = (role: "user" | "assistant", content: string, quickReplies?: string[]) => {
    setMessages((prev) => [
      ...prev,
      {
        id: Date.now().toString(),
        role,
        content,
        timestamp: Date.now(),
        quickReplies,
      },
    ]);
  };

  const handleInitialSubmit = async (product: string) => {
    setProductName(product);
    setIsLoading(true);
    addMessage("user", product);

    try {
      const res = await fetch("/api/ai/clarify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userInput: product }),
      });

      const data = await res.json();

      if (data.response) {
        addMessage("assistant", data.response, data.quickReplies);
        setCurrentStep("clarify");
      }
    } catch (error) {
      console.error("Error:", error);
      addMessage("assistant", "حدث خطأ، حاول مرة أخرى");
    } finally {
      setIsLoading(false);
    }
  };

  const handleUserResponse = async (response?: string) => {
    const input = response || userInput;
    if (!input.trim()) return;

    setIsLoading(true);
    addMessage("user", input.trim());
    setUserInput("");

    try {
      if (currentStep === "clarify") {
        const res = await fetch("/api/ai/validate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            productName,
            previousContext: input,
          }),
        });

        const data = await res.json();
        addMessage("assistant", data.response);
        setCurrentStep("validate");
      } else if (currentStep === "validate") {
        const res = await fetch("/api/ai/search", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            productName,
            specs: input,
            country: "egypt",
          }),
        });

        const data = await res.json();
        addMessage("assistant", "جاري البحث في أفضل المتاجر...");
        
        if (data.products) {
          setProducts(data.products);
        } else {
          setProducts(DEFAULT_PRODUCTS);
        }
        setCurrentStep("search");
      } else if (currentStep === "search") {
        addMessage("assistant", "عايض تبحث عن كوبونات خصم؟", [" ✅ ابحث ", " تخطي "]);
        setCurrentStep("coupons");
      } else if (currentStep === "coupons" && (input.includes("ابحث") || input.includes("نعم") || input.includes("أيوه"))) {
        const res = await fetch("/api/ai/coupons", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ productName }),
        });

        const data = await res.json();
        
        if (data.coupons) {
          setCoupons(data.coupons);
        } else {
          setCoupons(DEFAULT_COUPONS);
        }
        setCurrentStep("summary");
      } else if (currentStep === "coupons") {
        setCurrentStep("summary");
      }
    } catch (error) {
      console.error("Error:", error);
      addMessage("assistant", "حدث خطأ، حاول مرة أخرى");
    } finally {
      setIsLoading(false);
    }
  };

  const resetChat = () => {
    setCurrentStep("landing");
    setMessages([]);
    setProductName("");
    setProductSpecs("");
    setProducts([]);
    setCoupons([]);
    setUserInput("");
  };

  const renderStepIndicator = () => {
    if (currentStep === "landing") return null;

    const steps: Step[] = ["clarify", "validate", "specs", "search", "coupons", "summary"];
    const currentIndex = steps.indexOf(currentStep);

    return (
      <div className="flex items-center gap-2 mb-4 overflow-x-auto pb-2">
        {steps.slice(0, currentIndex + 1).map((step, idx) => (
          <div
            key={step}
            className={`step-indicator ${idx === currentIndex ? "bg-[#1A7A4A] text-white" : ""}`}
          >
            {idx < currentIndex ? "✓" : idx === currentIndex ? "●" : "○"} {step}
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="flex flex-col min-h-screen">
      <header className="py-4 text-center border-b bg-white">
        <h1 className="text-xl font-bold text-[#1A7A4A]">وفّر مالك</h1>
      </header>

      <main className="flex-1 max-w-2xl mx-auto w-full px-4 py-6">
        {currentStep === "landing" ? (
          <Hero onSubmit={handleInitialSubmit} isLoading={isLoading} />
        ) : (
          <div className="flex flex-col h-full">
            {renderStepIndicator()}

            <div
              ref={chatContainerRef}
              className="flex-1 overflow-y-auto mb-4"
            >
              <AnimatePresence>
                {messages.map((message) => (
                  <ChatBubble key={message.id} message={message} />
                ))}
              </AnimatePresence>

              {isLoading && <LoadingState />}

              {currentStep === "search" && products.length > 0 && (
                <div className="mt-4">
                  <h3 className="font-semibold text-gray-700 mb-3">أفضل المنتجات:</h3>
                  {products.map((product) => (
                    <ProductCard key={product.rank} product={product} />
                  ))}
                </div>
              )}

              {currentStep === "coupons" && coupons.length > 0 && (
                <div className="mt-4">
                  <h3 className="font-semibold text-gray-700 mb-3">🎟️ كوبونات متاحة:</h3>
                  {coupons.map((coupon, idx) => (
                    <CouponCard key={idx} coupon={coupon} />
                  ))}
                </div>
              )}

              {currentStep === "summary" && (
                <SavingsSummary
                  productName={productName}
                  products={products}
                  coupons={coupons}
                  onBuyNow={() => {}}
                  onSearchAnother={resetChat}
                />
              )}
            </div>

            {currentStep !== "summary" && (
              <div className="flex gap-2">
                <input
                  type="text"
                  value={userInput}
                  onChange={(e) => setUserInput(e.target.value)}
                  placeholder="اكتب إجابتك..."
                  className="flex-1 px-4 py-3 border-2 border-gray-200 rounded-full focus:outline-none focus:border-[#1A7A4A]"
                  onKeyDown={(e) => e.key === "Enter" && handleUserResponse()}
                  disabled={isLoading}
                />
                <button
                  onClick={() => handleUserResponse()}
                  disabled={isLoading}
                  className="px-6 py-3 bg-[#1A7A4A] text-white rounded-full font-medium disabled:opacity-50"
                >
                  إرسال
                </button>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}