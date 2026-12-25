

"use client";

import { useState } from "react";
import { Filter } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useRouter } from "next/navigation";
import { BatchType } from "@/lib/types/batchType";

type Status = "all" | BatchType["status"];

const statuses = [
    { value: "all", label: "All Status" },
    { value: "open", label: "Open" },
    { value: "dispatched", label: "Dispatched" },
    { value: "delivered", label: "Delivered" },
    { value: "cancelled", label: "Cancelled" },
];

export function StatusFilter() {
    const router = useRouter();

    const [status, setStatus] = useState<Status>("all");

    const handleStatusChange = (value: Status | null) => {
        if (value === null) return;

        setStatus(value);
        console.log("value of status filter", value);

        const params = new URLSearchParams();

        params.set("batchStatus", value);

        router.push(`/admin/all-batches?${params.toString()}`);
    };

    return (
        <div className="w-full sm:w-48">
            <Select value={status} onValueChange={handleStatusChange}>
                <SelectTrigger
                    aria-label="Filter batches by status"
                    className="h-10 w-full cursor-pointer rounded-xl border-emerald-200 bg-white px-3.5 text-sm font-medium text-stone-900 shadow-sm focus-visible:border-emerald-500 focus-visible:ring-2 focus-visible:ring-emerald-100"
                >
                    <Filter className="size-4 text-emerald-600" aria-hidden="true" />
                    <SelectValue placeholder="Filter by status">
                        {statuses.find((option) => option.value === status)?.label}
                    </SelectValue>

                </SelectTrigger>
                <SelectContent>
                    {statuses.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                            {option.label}
                        </SelectItem>
                    ))}
                </SelectContent>
            </Select>
        </div>
    );
}
