

"use client";

import { ArrowUpDown } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useRouter } from "next/navigation";

const sortOptions = [
    { value: "desc", label: "Price: High to Low" },
    { value: "asc", label: "Price: Low to High" },
    { value: "newest", label: "Latest Batches" },
];

export function SortFilter() {
    const router = useRouter();

    const handleSortChange = (value: string | null) => {
        if (value === null) return;

        const params = new URLSearchParams(window.location.search);

        if (value === "default") {
            params.delete("sort");
        } else {
            params.set("sort", value);
        }

        params.set("page", "1"); // Reset pagination

        router.push(`/browseBatches?${params.toString()}`);
    };

    return (
        <div className="w-full">
            <Select defaultValue="default" onValueChange={handleSortChange}>
                <SelectTrigger
                    aria-label="Sort batches by price"
                    className="h-11 w-full cursor-pointer rounded-xl border-emerald-200 bg-white px-3.5 text-sm font-medium text-stone-900 shadow-sm focus-visible:border-emerald-500 focus-visible:ring-2 focus-visible:ring-emerald-100"
                >
                    <ArrowUpDown className="size-4 text-emerald-600" aria-hidden="true" />
                    <SelectValue placeholder="Sort By (Default)">
                        {(value) =>
                            value === "default"
                                ? "Sort By (Default)"
                                : sortOptions.find((option) => option.value === value)?.label
                        }
                    </SelectValue>
                </SelectTrigger>

                <SelectContent>
                    <SelectItem value="default">Sort By (Default)</SelectItem>

                    {sortOptions.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                            {option.label}
                        </SelectItem>
                    ))}
                </SelectContent>
            </Select>
        </div>
    );
}
