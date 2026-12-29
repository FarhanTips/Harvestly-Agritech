

"use client";

import { Filter } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useRouter } from "next/navigation";

const statuses = ["Pending", "Confirmed", "Dispatched", "Delivered", "Failed", "Cancelled"];

export function StatusFilter() {
    const router = useRouter();

    const handleStatusChange = (value: string | null) => {
        if (value === null) return;

        const params = new URLSearchParams(window.location.search);

        if (value === "all") {
            params.delete("status");
        } else {
            params.set("status", value);
        }

        router.push(`/user/my-orders?${params.toString()}`);
    };

    return (
        <div className="w-full sm:w-48">
            <Select defaultValue="all" onValueChange={handleStatusChange}>
                <SelectTrigger
                    aria-label="Filter orders by status"
                    className="h-11 w-full cursor-pointer rounded-xl border-emerald-200 bg-white px-3.5 text-sm font-medium text-stone-900 shadow-sm focus-visible:border-emerald-500 focus-visible:ring-2 focus-visible:ring-emerald-100"
                >
                    <Filter
                        className="size-4 text-emerald-600"
                        aria-hidden="true"
                    />
                    <SelectValue placeholder="All Status">
                        {(value) =>
                            value === "all"
                                ? "All Status"
                                : value.charAt(0).toUpperCase() + value.slice(1)
                        }
                    </SelectValue>
                </SelectTrigger>

                <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>

                    {statuses.map((status) => (
                        <SelectItem key={status} value={status.toLowerCase()}>
                            {status}
                        </SelectItem>
                    ))}
                </SelectContent>
            </Select>
        </div>
    );
}
