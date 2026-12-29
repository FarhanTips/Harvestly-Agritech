

import { OrderType } from "@/lib/types/orderType";


export const orderStatusMeta: Record<
    OrderType["status"],
    { badge: string; dot: string; border: string; footer: string }
> = {
    pending: {
        badge: "border-blue-200 bg-blue-50 text-blue-700",
        dot: "bg-blue-500",
        border: "border-t-blue-500",
        footer: "border-blue-100 bg-blue-50/40",
    },
    confirmed: {
        badge: "border-green-200 bg-green-50 text-green-700",
        dot: "bg-green-500",
        border: "border-t-green-500",
        footer: "border-green-100 bg-green-50/40",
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
    failed: {
        badge: "border-purple-200 bg-purple-50 text-purple-700",
        dot: "bg-purple-500",
        border: "border-t-purple-500",
        footer: "border-purple-100 bg-purple-50/40",
    },
};



export const paymentStatusMeta: Record<
    OrderType["paymentStatus"],
    { label: string; badge: string }
> = {
    unpaid: {
        label: "Unpaid",
        badge: "border-rose-200 bg-rose-50 text-rose-700",
    },
    paid: {
        label: "Paid",
        badge: "border-emerald-200 bg-emerald-50 text-emerald-700",
    },
    refund_pending: {
        label: "Refund Pending",
        badge: "border-amber-200 bg-amber-50 text-amber-700",
    },
};





