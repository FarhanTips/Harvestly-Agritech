

"use client"
import { Ban, CheckCircle2, Truck } from "lucide-react"

import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogMedia, AlertDialogTitle, AlertDialogTrigger, } from "@/components/ui/alert-dialog"
import { Button } from "@/components/ui/button"
import { useRouter } from "next/navigation";
import { useState } from "react"
import { toast } from "@/components/ui/toast"
import { BatchType } from "@/lib/types/batchType";
import { updateBatchStatus } from "@/lib/actions/batches";


interface UpdateBatchStatusDialogProps {
    batch: BatchType;
    action: string
}

export function UpdateBatchStatusDialog({ batch, action }: UpdateBatchStatusDialogProps) {

    const [open, setOpen] = useState(false);
    const router = useRouter();

    const handleDeleteButton = async () => {
        setOpen(false);

        const result = await updateBatchStatus(batch._id, action);
        console.log("update batch status result", result);
        if (result.modifiedCount > 0) {
            toast.add({
                title: `${action} Successful!`,
                description: `The bach has been ${action} successfully.`,
            });
            router.refresh();
        }
    }

    if (action !== "cancelled" && action !== "dispatched" && action !== "delivered") {
        return null;
    }

    const triggerButton =
        action === "cancelled" ? (
            <Button
                type="button"
                variant="outline"
                size="xs"
                className="cursor-pointer rounded-lg border-amber-200 bg-amber-50 text-amber-700 hover:bg-amber-100"
            >
                <Ban className="size-3.5" />
                Cancel
            </Button>
        ) : action === "dispatched" ? (
            <Button
                type="button"
                variant="outline"
                size="xs"
                className="cursor-pointer rounded-lg border-sky-200 bg-sky-50 text-sky-700 hover:bg-sky-100"
            >
                <Truck className="size-3.5" />
                Dispatch
            </Button>
        ) : (
            <Button
                type="button"
                variant="outline"
                size="xs"
                className="cursor-pointer rounded-lg border-teal-200 bg-teal-50 text-teal-700 hover:bg-teal-100"
            >
                <CheckCircle2 className="size-3.5" />
                Mark as Delivered
            </Button>
        );

    const mediaClass =
        action === "cancelled"
            ? "bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400"
            : action === "dispatched"
                ? "bg-sky-100 text-sky-600 dark:bg-sky-900/30 dark:text-sky-400"
                : "bg-teal-100 text-teal-600 dark:bg-teal-900/30 dark:text-teal-400";

    const mediaIcon =
        action === "cancelled" ? (
            <Ban className="size-5" />
        ) : action === "dispatched" ? (
            <Truck className="size-5" />
        ) : (
            <CheckCircle2 className="size-5" />
        );


    // Dialog title
    const dialogTitle =
        action === "cancelled"
            ? "Cancel Batch?"
            : action === "dispatched"
                ? "Dispatch Batch?"
                : "Mark Batch as Delivered?";


    // Dialog Description
    const dialogDescription =
        action === "cancelled"
            ? "early booking will stop taking orders. Every paid order of this batch becomes Cancelled / Refund pending. This cannot be undone."
            : action === "dispatched"
                ? "all orders in this batch will be marked as dispatched. Please make sure all orders have been properly dispatched before continuing. This cannot be undone."
                : "all orders in this batch will be marked as delivered. Customers will see the completed delivery status. This cannot be undone.";


    // Button Text
    const cancelButtonText =
        action === "cancelled" ? "Keep it" : "Cancel";

    const actionButtonText =
        action === "cancelled"
            ? "Cancel Batch"
            : action === "dispatched"
                ? "Dispatch Batch"
                : "Mark as Delivered";


    return (
        <AlertDialog open={open} onOpenChange={setOpen}>
            <AlertDialogTrigger render={triggerButton} />
            <AlertDialogContent size="default" >
                <AlertDialogHeader>
                    <AlertDialogMedia className={mediaClass}>
                        {mediaIcon}
                    </AlertDialogMedia>
                    <AlertDialogTitle>{dialogTitle}</AlertDialogTitle>

                    <AlertDialogDescription className="text-justify text-sm leading-relaxed text-stone-500">
                        <span className="font-semibold text-stone-700">{batch.title}</span>, {dialogDescription}
                    </AlertDialogDescription>

                </AlertDialogHeader>

                <AlertDialogFooter>
                    <AlertDialogCancel variant="outline">{cancelButtonText}</AlertDialogCancel>
                    <AlertDialogAction onClick={handleDeleteButton} variant="destructive">{actionButtonText}</AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    )
}


