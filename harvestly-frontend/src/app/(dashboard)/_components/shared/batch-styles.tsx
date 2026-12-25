

import { BatchType } from "@/lib/types/batchType";


export const categoryStyles: Record<string, string> = {
    Fruit: "border-orange-200 bg-orange-50 text-orange-700",
    Vegetable: "border-emerald-200 bg-emerald-50 text-emerald-700",
    "Rice & Grain": "border-amber-200 bg-amber-50 text-amber-700",
    Fish: "border-sky-200 bg-sky-50 text-sky-700",
    "Honey & Dairy": "border-yellow-200 bg-yellow-50 text-yellow-700",
    Spice: "border-rose-200 bg-rose-50 text-rose-700",
};

export const statusMeta: Record<
    BatchType["status"],
    { badge: string; dot: string; border: string; footer: string }
> = {
    open: {
        badge: "border-emerald-200 bg-emerald-50 text-emerald-700",
        dot: "bg-emerald-500",
        border: "border-t-emerald-500",
        footer: "border-emerald-100 bg-emerald-50/40",
    },
    dispatched: {
        badge: "border-amber-200 bg-amber-50 text-amber-700",
        dot: "bg-amber-500",
        border: "border-t-amber-500",
        footer: "border-amber-100 bg-amber-50/40",
    },
    delivered: {
        badge: "border-blue-200 bg-blue-50 text-blue-700",
        dot: "bg-blue-500",
        border: "border-t-blue-500",
        footer: "border-blue-100 bg-blue-50/40",
    },
    cancelled: {
        badge: "border-rose-200 bg-rose-50 text-rose-700",
        dot: "bg-rose-500",
        border: "border-t-rose-400",
        footer: "border-rose-100 bg-rose-50/35",
    },
};

