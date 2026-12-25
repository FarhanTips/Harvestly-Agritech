"use client";

import { Sprout } from "lucide-react";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

const categories = [
    "Fruit",
    "Vegetable",
    "Rice & Grain",
    "Fish",
    "Honey & Dairy",
    "Spice",
];

export function CategoryFilter() {
    const handleCategoryChange = () => {
        // TODO: implement category filter handling here later.
    };

    return (
        <div className="w-full">
            <Select defaultValue="all" onValueChange={handleCategoryChange}>
                <SelectTrigger
                    aria-label="Filter batches by category"
                    className="h-11 w-full cursor-pointer rounded-xl border-emerald-200 bg-white px-3.5 text-sm font-medium text-stone-900 shadow-sm focus-visible:border-emerald-500 focus-visible:ring-2 focus-visible:ring-emerald-100"
                >
                    <Sprout
                        className="size-4 text-emerald-600"
                        aria-hidden="true"
                    />
                    <SelectValue placeholder="All Categories" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    {categories.map((category) => (
                        <SelectItem key={category} value={category}>
                            {category}
                        </SelectItem>
                    ))}
                </SelectContent>
            </Select>
        </div>
    );
}
