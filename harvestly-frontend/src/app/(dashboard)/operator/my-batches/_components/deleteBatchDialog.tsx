

"use client"
import { Trash2, Trash2Icon } from "lucide-react"

import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogMedia, AlertDialogTitle, AlertDialogTrigger, } from "@/components/ui/alert-dialog"
import { Button } from "@/components/ui/button"
import { useRouter } from "next/navigation";
import { useState } from "react"
import { toast } from "@/components/ui/toast"
import { deleteBatch } from "@/lib/actions/batches";


interface DeleteBatchDialogProps {
    batchId: string
}

export function DeleteBatchDialog({ batchId }: DeleteBatchDialogProps) {
    const [open, setOpen] = useState(false);
    const router = useRouter();

    const handleDeleteButton = async () => {
        setOpen(false);

        const result = await deleteBatch(batchId);
        console.log("delete result", result);
        if (result.success) {
            toast.add({
                title: "Delete Successful!",
                description: "The batch has been deleted successfully.",
            });
            router.refresh();
        } else {
            toast.add({
                title: "Delete Failed!",
                description: result.msg,
            });
        }
    }
    
    return (
        <AlertDialog open={open} onOpenChange={setOpen}>
            <AlertDialogTrigger
                render={<Button variant="destructive" size="icon-xs" className={"cursor-pointer rounded-lg"} ><Trash2 className="size-3.5" /></Button>}
            />
            <AlertDialogContent size="sm">
                <AlertDialogHeader>
                    <AlertDialogMedia className="bg-destructive/10 text-destructive dark:bg-destructive/20 dark:text-destructive">
                        <Trash2Icon />
                    </AlertDialogMedia>
                    <AlertDialogTitle>Delete Batch?</AlertDialogTitle>
                    <AlertDialogDescription>
                        This will permanently delete this Batch from the DataBase.
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogCancel variant="outline">Cancel</AlertDialogCancel>
                    <AlertDialogAction onClick={handleDeleteButton} variant="destructive">Delete</AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    )
}


