"use client";

import { MapPin } from "lucide-react";
import { districts } from "@/components/districts";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

export function DistrictFilter() {
    const handleDistrictChange = () => {
        // TODO: implement district filter handling here later.
    };

    return (
        <div className="w-full">
            <Select defaultValue="all" onValueChange={handleDistrictChange}>
                <SelectTrigger
                    aria-label="Filter batches by district"
                    className="h-11 w-full cursor-pointer rounded-xl border-emerald-200 bg-white px-3.5 text-sm font-medium text-stone-900 shadow-sm focus-visible:border-emerald-500 focus-visible:ring-2 focus-visible:ring-emerald-100"
                >
                    <MapPin
                        className="size-4 text-emerald-600"
                        aria-hidden="true"
                    />
                    <SelectValue placeholder="All Districts" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="all">All Districts</SelectItem>
                    {districts.map((district) => (
                        <SelectItem key={district} value={district}>
                            {district}
                        </SelectItem>
                    ))}
                </SelectContent>
            </Select>
        </div>
    );
}
