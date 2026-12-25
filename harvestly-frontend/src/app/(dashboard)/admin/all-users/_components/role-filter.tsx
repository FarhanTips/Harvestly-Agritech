

"use client";

import { useState } from "react";
import { Filter } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useRouter } from "next/navigation";

type Role = "all" | "user" | "operator" | "admin";

const roles = [
    { value: "all", label: "All Roles" },
    { value: "user", label: "Buyer" },
    { value: "operator", label: "Operator" },
    { value: "admin", label: "Admin" },
];

export function RoleFilter() {
    const router = useRouter();

    const [role, setRole] = useState<Role>("all");

    const handleRoleChange = (value: Role | null) => {
        if (value === null) return;

        setRole(value);
        console.log("value of role filter", value);

        const params = new URLSearchParams();

        params.set("userRole", value);

        router.push(`/admin/all-users?${params.toString()}`);
    };

    return (
        <div className="w-full sm:w-48">
            <Select value={role} onValueChange={handleRoleChange}>
                <SelectTrigger
                    aria-label="Filter users by role"
                    className="h-10 w-full cursor-pointer rounded-xl border-emerald-200 bg-white px-3.5 text-sm font-medium text-stone-900 shadow-sm focus-visible:border-emerald-500 focus-visible:ring-2 focus-visible:ring-emerald-100"
                >
                    <Filter className="size-4 text-emerald-600" aria-hidden="true" />
                    <SelectValue placeholder="Filter by role">
                        {roles.find((option) => option.value === role)?.label}
                    </SelectValue>

                </SelectTrigger>
                <SelectContent>
                    {roles.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                            {option.label}
                        </SelectItem>
                    ))}
                </SelectContent>
            </Select>
        </div>
    );
}





// মনে রাখবে:
// - SelectItem → Dropdown-এর option নির্ধারণ করে।
// - onValueChange → Selected value দেয়।
// - useState → Selected value সংরক্ষণ করে।
// - SelectValue → Filter box-এ কী দেখাবে তা নির্ধারণ করে।


