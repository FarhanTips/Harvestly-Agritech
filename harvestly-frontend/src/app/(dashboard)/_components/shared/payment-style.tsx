import { PaymentType } from "@/lib/types/paymentType";


export const statusMeta: Record<
    PaymentType["status"],
    { badge: string; dot: string; border: string; footer: string }
> = {
    VALID: {
        badge: "border-green-200 bg-green-50 text-green-700",
        dot: "bg-green-500",
        border: "border-t-green-500",
        footer: "border-green-100 bg-green-50/40",
    },
    CANCELLED: {
        badge: "border-orange-200 bg-orange-50 text-orange-700",
        dot: "bg-orange-500",
        border: "border-t-orange-500",
        footer: "border-orange-100 bg-orange-50/40",
    },
    FAILED: {
        badge: "border-red-200 bg-red-50 text-red-700",
        dot: "bg-red-500",
        border: "border-t-red-500",
        footer: "border-red-100 bg-red-50/40",
    },
};

