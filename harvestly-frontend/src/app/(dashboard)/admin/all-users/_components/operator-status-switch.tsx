

"use client";

import { Switch } from "@/components/ui/switch";
import { toast } from "@/components/ui/toast";
import { updateOperatorisVerified } from "@/lib/actions/users";
import { UserType } from "@/lib/types/userType";
import { useRouter } from "next/navigation";

function StatusBadge({ isVerified }: { isVerified: boolean }) {
    return (
        <span
            className={
                isVerified
                    ? "inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700"
                    : "inline-flex items-center gap-1.5 rounded-full border border-rose-200 bg-rose-50 px-2.5 py-0.5 text-xs font-semibold text-rose-700"
            }
        >
            <span
                className={`size-1.5 rounded-full ${isVerified ? "bg-emerald-500" : "bg-rose-500"}`}
            />
            {isVerified ? "Verified" : "Not Verified"}
        </span>
    );
}

export function OperatorStatusSwitch({ user }: { user: UserType }) {
    const router = useRouter();

    const handleChange = async (isVerified: boolean) => {
        console.log("isVerified", isVerified);

        const resultUserisVerifiedusUpdate = await updateOperatorisVerified(user._id, isVerified);
        console.log("resultUserisVerifiedusUpdate", resultUserisVerifiedusUpdate);
        if (resultUserisVerifiedusUpdate.modifiedCount > 0) {
            toast.add({
                type: "success",
                description: "Update Successful!",
            });
            router.refresh();
        }
        else {
            toast.add({
                type: "error",
                description: "Update Failed. Try Again Later!",
            });
        }
    };

    return (
        <div className="flex items-center gap-2">
            <Switch
                className="cursor-pointer"
                checked={Boolean(user.isVerified)}
                onCheckedChange={handleChange}
                aria-label="Toggle operator verification"
            />
            <StatusBadge isVerified={Boolean(user.isVerified)} />
        </div>
    );
}
