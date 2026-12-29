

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
        badge: "border-sky-200 bg-sky-50 text-sky-700",
        dot: "bg-sky-500",
        border: "border-t-sky-500",
        footer: "border-sky-100 bg-sky-50/40",
    },
    dispatched: {
        badge: "border-orange-200 bg-orange-50 text-orange-700",
        dot: "bg-orange-500",
        border: "border-t-orange-500",
        footer: "border-orange-100 bg-orange-50/40",
    },
    delivered: {
        badge: "border-teal-200 bg-teal-50 text-teal-700",
        dot: "bg-teal-500",
        border: "border-t-teal-500",
        footer: "border-teal-100 bg-teal-50/40",
    },
    cancelled: {
        badge: "border-red-200 bg-red-50 text-red-700",
        dot: "bg-red-500",
        border: "border-t-red-500",
        footer: "border-red-100 bg-red-50/40",
    },
};

