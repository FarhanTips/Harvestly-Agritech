

'use client';

import { districts } from '@/components/districts';
import { Button } from '@/components/ui/button';
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger, } from '@/components/ui/dialog';
import { Field, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { toast } from '@/components/ui/toast';
import { updateBatch } from '@/lib/actions/batches';
import { BatchType } from '@/lib/types/batchType';
import { Check, ImagePlus, Pencil, Upload } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { ChangeEvent, SyntheticEvent, useState } from 'react';



export function EditBatchDialog({ batch, }: { batch: BatchType }) {
    const router = useRouter();

    const [open, setOpen] = useState(false);
    const [image, setImage] = useState<File | null>(null);
    const [preview, setPreview] = useState(batch.image);
    const [submitting, setSubmitting] = useState(false);

    const resetPhoto = () => {
        if (preview.startsWith("blob:")) URL.revokeObjectURL(preview);
        setImage(null);
        setPreview(batch.image ?? "");
    };


    const soldKg = batch.totalKg - batch.availableKg;

    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const minHarvestDate = `${tomorrow.getFullYear()}-${String(tomorrow.getMonth() + 1).padStart(2, '0')}-${String(tomorrow.getDate()).padStart(2, '0')}`;

    const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0] ?? null;
        if (preview.startsWith('blob:')) URL.revokeObjectURL(preview);
        setImage(file);
        setPreview(file ? URL.createObjectURL(file) : batch.image);
    };

    const handleSubmit = async (e: SyntheticEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        setSubmitting(true);


        let imageUrl = batch.image;

        setOpen(false);
        resetPhoto();

        try {

            if (image) {
                const imageData = new FormData();
                imageData.append('image', image);

                const res = await fetch(
                    `https://api.imgbb.com/1/upload?key=${process.env.NEXT_PUBLIC_IMGBB_API_KEY}`,
                    { method: 'POST', body: imageData }
                );
                const data = await res.json();

                if (!res.ok || !data.success) {
                    toast.add({ type: 'error', description: 'Image upload failed!' });
                    return;
                }
                imageUrl = data.data.url;
            }

            const totalKg = Number(formData.get('totalKg'));
            const minOrderKg = Number(formData.get('minOrderKg'));
            const availableKg = totalKg - soldKg;

            if (minOrderKg > availableKg) {
                toast.add({
                    type: 'error',
                    description: 'Min order cannot be greater than available kg'
                });
                return;
            }

            const editedBatch = {
                title: String(formData.get('title')),
                description: String(formData.get('description')),
                district: String(formData.get('district')),
                harvestDate: String(formData.get('harvestDate')),
                totalKg,
                availableKg,
                pricePerKg: Number(formData.get('pricePerKg')),
                minOrderKg,
                deliveryCharge: Number(formData.get('deliveryCharge')),
                image: imageUrl,
            };

            console.log("edited batch", editedBatch)

            const updateResult = await updateBatch(batch._id, editedBatch);
            console.log("updateResult", updateResult);
            if (updateResult.modifiedCount > 0) {
                toast.add({
                    type: "success",
                    description: "Update Successful!",
                });
                setImage(null);
                setPreview(imageUrl);
                router.refresh();

            }

            else {
                toast.add({
                    type: "error",
                    description: "Update Failed. Try Again Later!",
                });
            }

        } catch {
            toast.add({ type: 'error', description: 'Something went wrong.' });
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <Dialog
            open={open}
            onOpenChange={(isOpen) => {
                setOpen(isOpen);

                if (!isOpen) {
                    resetPhoto();
                }
            }}>
            <DialogTrigger render={
                <Button
                    variant="outline"
                    size="icon-xs"
                    className="cursor-pointer rounded-lg border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100">

                    <Pencil className="size-3.5" />
                </Button>} />

            <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-xl">
                <DialogHeader>
                    <DialogTitle>Edit Batch</DialogTitle>
                    <DialogDescription>Update your batch details and click save.</DialogDescription>
                </DialogHeader>

                <form onSubmit={handleSubmit}>
                    <FieldGroup className="gap-4">
                        <Field>
                            <FieldLabel htmlFor="cropName">Crop</FieldLabel>
                            <Input
                                id="cropName"
                                name="cropName"
                                value={`${batch.cropName} (${batch.category})`}
                                readOnly
                                className="cursor-not-allowed bg-stone-100 text-stone-600"
                            />
                        </Field>

                        <Field>
                            <FieldLabel htmlFor="title">Batch Title</FieldLabel>
                            <Input id="title" name="title" defaultValue={batch.title} required />
                        </Field>

                        <Field>
                            <FieldLabel htmlFor="description">Description</FieldLabel>
                            <textarea
                                id="description"
                                name="description"
                                defaultValue={batch.description}
                                className="min-h-20 w-full rounded-lg border p-3 text-sm"
                                required
                            />
                        </Field>

                        <div className="grid gap-4 sm:grid-cols-2">
                            <Field>
                                <FieldLabel htmlFor="district">District</FieldLabel>
                                <select
                                    id="district"
                                    name="district"
                                    defaultValue={batch.district}
                                    className="h-10 w-full rounded-lg border px-3 text-sm"
                                    required
                                >
                                    {districts.map((d) => (
                                        <option key={d} value={d}>
                                            {d}
                                        </option>
                                    ))}
                                </select>
                            </Field>

                            <Field>
                                <FieldLabel htmlFor="harvestDate">Harvest Date</FieldLabel>
                                <Input
                                    id="harvestDate"
                                    name="harvestDate"
                                    type="date"
                                    defaultValue={batch.harvestDate.slice(0, 10)}
                                    min={minHarvestDate}
                                    required
                                />
                            </Field>
                        </div>

                        <div className="grid gap-4 sm:grid-cols-2">
                            <Field>
                                <FieldLabel htmlFor="totalKg">Total Kg</FieldLabel>
                                <Input
                                    id="totalKg"
                                    name="totalKg"
                                    type="number"
                                    step="0.01"
                                    defaultValue={batch.totalKg}
                                    min={soldKg}
                                    required
                                />
                            </Field>

                            <Field>
                                <FieldLabel htmlFor="pricePerKg">Price per Kg (৳)</FieldLabel>
                                <Input
                                    id="pricePerKg"
                                    name="pricePerKg"
                                    type="number"
                                    defaultValue={batch.pricePerKg}
                                    required
                                />
                            </Field>

                            <Field>
                                <FieldLabel htmlFor="minOrderKg">Min Order (kg)</FieldLabel>
                                <Input
                                    id="minOrderKg"
                                    name="minOrderKg"
                                    type="number"
                                    step="0.5"
                                    defaultValue={batch.minOrderKg}
                                    required
                                />
                            </Field>

                            <Field>
                                <FieldLabel htmlFor="deliveryCharge">Delivery Charge (৳)</FieldLabel>
                                <Input
                                    id="deliveryCharge"
                                    name="deliveryCharge"
                                    type="number"
                                    defaultValue={batch.deliveryCharge}
                                    required
                                />
                            </Field>
                        </div>

                        <Field>
                            <FieldLabel>Batch Image (optional)</FieldLabel>
                            {preview ? (
                                <div className="flex flex-col gap-3 rounded-xl border-2 border-emerald-300 bg-emerald-50/70 p-3 sm:flex-row sm:items-center sm:p-4">
                                    <div
                                        style={{ backgroundImage: `url(${preview})` }}
                                        className="h-24 w-full shrink-0 rounded-lg border border-emerald-200 bg-white bg-cover bg-center sm:size-20"
                                    />

                                    <div className="min-w-0 flex-1">
                                        <p className="flex items-center gap-1.5 text-sm font-semibold text-stone-700">
                                            <Check className="size-4 text-emerald-600" aria-hidden="true" />
                                            {image ? 'New image selected' : 'Current image'}
                                        </p>
                                        <p className="mt-0.5 truncate text-xs text-stone-500">
                                            {image?.name ?? 'Keep current photo or change it'}
                                        </p>
                                    </div>

                                    <label
                                        htmlFor="editBatchImage"
                                        className="w-fit shrink-0 cursor-pointer rounded-lg border border-emerald-200 bg-white px-3 py-1.5 text-xs font-semibold text-emerald-700 transition-colors hover:bg-emerald-50"
                                    >
                                        Change Image
                                    </label>

                                    <input
                                        id="editBatchImage"
                                        type="file"
                                        accept="image/*"
                                        className="sr-only"
                                        onChange={handleImageChange}
                                    />
                                </div>
                            ) : (
                                <label
                                    htmlFor="editBatchImage"
                                    className="group flex cursor-pointer items-center gap-3 rounded-xl border-2 border-dashed border-emerald-200 bg-emerald-50/40 p-4 transition-colors hover:border-emerald-300 hover:bg-emerald-50/70"
                                >
                                    <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-white text-emerald-600 shadow-sm transition-transform duration-200 group-hover:-translate-y-0.5">
                                        <Upload className="size-5" aria-hidden="true" />
                                    </span>
                                    <span className="min-w-0">
                                        <span className="flex items-center gap-1.5 text-sm font-semibold text-stone-700">
                                            <ImagePlus className="size-4 text-emerald-600" aria-hidden="true" />
                                            Click to upload an image
                                        </span>
                                        <span className="mt-0.5 block text-xs text-stone-500">PNG or JPG</span>
                                    </span>

                                    <input
                                        id="editBatchImage"
                                        type="file"
                                        accept="image/*"
                                        className="sr-only"
                                        onChange={handleImageChange}
                                    />
                                </label>
                            )}
                        </Field>
                    </FieldGroup>

                    <DialogFooter className="mt-6">
                        <DialogClose render={<Button type="button" variant="outline">Cancel</Button>} />
                        <Button type="submit" disabled={submitting}>
                            {submitting ? 'Saving...' : 'Save Changes'}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}

