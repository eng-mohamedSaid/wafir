export type Step = "landing" | "clarify" | "validate" | "specs" | "search" | "coupons" | "summary";

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: number;
  quickReplies?: string[];
}

export interface Product {
  rank: number;
  name: string;
  price: string;
  store: string;
  url: string;
  rating: number;
}

export interface Coupon {
  store: string;
  discount: number;
  code: string;
  expires: string;
}

export interface AppState {
  currentStep: Step;
  messages: ChatMessage[];
  productName: string;
  productSpecs: string;
  products: Product[];
  coupons: Coupon[];
  isLoading: boolean;
  country: "egypt" | "saudi";
}

export const STEP_LABELS: Record<Step, string> = {
  landing: "ابدأ",
  clarify: "تأكيد المنتج",
  validate: "التحقق من الحاجة",
  specs: "المواصفات",
  search: "البحث",
  coupons: "الكوبونات",
  summary: "الملخص",
};