"use client";

import { Switch } from "@/components/ui/switch";
import { updateCropStatus } from "@/lib/actions/crops";
import { toast } from "@/components/ui/toast";
import { useRouter } from "next/navigation";
import { CropType } from "@/lib/types/cropType";

function StatusBadge({ isActive }: { isActive: boolean }) {
    return (
        <span
            className={
                isActive
                    ? "inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700"
                    : "inline-flex items-center gap-1.5 rounded-full border border-rose-200 bg-rose-50 px-2.5 py-0.5 text-xs font-semibold text-rose-700"
            }
        >
            <span
                className={`size-1.5 rounded-full ${isActive ? "bg-emerald-500" : "bg-rose-500"}`}
            />
            {isActive ? "Active" : "Inactive"}
        </span>
    );
}

export function CropStatusSwitch({crop}: {crop: CropType}) {
    const router = useRouter();
    // const [isPending, startTransition] = useTransition();

    const handleChange = async (status: boolean) => {
        const resultCropStatusUpdate = await updateCropStatus(crop._id, status);
        if (resultCropStatusUpdate.modifiedCount > 0) {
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
            <Switch className={'cursor-pointer'}
                checked={crop.isActive}
                onCheckedChange={handleChange}
                // disabled={isPending}
                aria-label="Toggle crop status"
            />

            <StatusBadge isActive={crop.isActive} />
        </div>
    );
}

