"use client";

import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";

export function SearchBatches() {
    const handleSearchChange = () => {
        // TODO: implement search handling here later.
    };

    return (
        <div className="relative w-full">
            <Search
                className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-emerald-600"
                aria-hidden="true"
            />
            <Input
                type="search"
                placeholder="Search by crop, batch, farm or district..."
                aria-label="Search harvest batches"
                onChange={handleSearchChange}
                className="h-11 w-full rounded-xl border-emerald-200 bg-white pr-4 pl-10 text-sm text-stone-900 shadow-sm placeholder:text-stone-400 focus-visible:border-emerald-500 focus-visible:ring-2 focus-visible:ring-emerald-100"
            />
        </div>
    );
}
