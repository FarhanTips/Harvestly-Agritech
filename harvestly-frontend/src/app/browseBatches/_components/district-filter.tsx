

"use client";

import { MapPin } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue, } from "@/components/ui/select";
import { useRouter } from "next/navigation";


interface DistrictType {
    district: string;
};

export function DistrictFilter({ allDistrictsofAllOpenBatches }: { allDistrictsofAllOpenBatches: DistrictType[] }) {
    const router = useRouter();

    const districts = [...new Set(allDistrictsofAllOpenBatches.map((batch) => batch.district).filter(Boolean))];

    const handleDistrictChange = (value: string | null) => {
        if (value === null) return;

        console.log("value of district filter", value);

        const params = new URLSearchParams(window.location.search);

        if (value === "all") {
            params.delete("district");
        } else {
            params.set("district", value);
        }

        params.set("page", "1"); // Reset pagination


        router.push(`/browseBatches?${params.toString()}`);
    };


    return (
        <div className="w-full">
            <Select defaultValue="all" onValueChange={handleDistrictChange}>
                <SelectTrigger
                    aria-label="Filter batches by district"
                    className="h-11 w-full cursor-pointer rounded-xl border-emerald-200 bg-white px-3.5 text-sm font-medium text-stone-900 shadow-sm focus-visible:border-emerald-500 focus-visible:ring-2 focus-visible:ring-emerald-100"
                >
                    <MapPin className="size-4 text-emerald-600" aria-hidden="true" />
                    <SelectValue placeholder="All Districts">
                        {(value) => value === "all" ? "All Districts" : value}
                    </SelectValue>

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

