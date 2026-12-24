

'use client'
import { districts } from "@/components/districts";
import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { toast } from "@/components/ui/toast";
import { createBatch } from "@/lib/actions/batches";
import { authClient } from "@/lib/auth-client";
import { CreateBatchInputType } from "@/lib/types/batchType";
import { CropThreeFieldsType } from "@/lib/types/cropType";
import { CalendarDays, Check, ChevronDown, ImagePlus, Loader2, MapPin, PlusCircle, Upload, UserRound } from "lucide-react";
import Link from "next/link";
import { ChangeEvent, SyntheticEvent, useState } from "react";



const inputClass =
    "h-11 rounded-xl border-stone-200 bg-stone-50/60 px-3.5 text-sm text-stone-900 transition-colors placeholder:text-stone-400 focus-visible:border-emerald-500 focus-visible:ring-2 focus-visible:ring-emerald-100";

const readOnlyClass =
    "h-11 cursor-not-allowed rounded-xl border-stone-200 bg-stone-100 px-3.5 text-sm text-stone-600 focus-visible:border-stone-200 focus-visible:ring-0";

const selectClass =
    "h-11 w-full appearance-none rounded-xl border border-stone-200 bg-stone-50/60 px-3.5 pr-10 text-sm text-stone-900 transition-colors outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100";

const textareaClass =
    "min-h-24 w-full resize-y rounded-xl border border-stone-200 bg-stone-50/60 px-3.5 py-3 text-sm text-stone-900 transition-colors placeholder:text-stone-400 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100";

const AddBatchCompo = ({ allCropsThreeFields }: { allCropsThreeFields: CropThreeFieldsType[] }) => {
    const { data: session } = authClient.useSession();

    const [image, setImage] = useState<File | null>(null);
    const [preview, setPreview] = useState("");
    const [submitting, setSubmitting] = useState(false);

    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const minHarvestDate = `${tomorrow.getFullYear()}-${String(tomorrow.getMonth() + 1).padStart(2, "0")}-${String(tomorrow.getDate()).padStart(2, "0")}`;

    const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0] ?? null;
        if (preview.startsWith("blob:")) URL.revokeObjectURL(preview);
        setImage(file);
        setPreview(file ? URL.createObjectURL(file) : "");
    };


    const handleSubmit = async (e: SyntheticEvent<HTMLFormElement>) => {
        e.preventDefault();
        const form = e.currentTarget;
        const formData = new FormData(form);

        if (!image) {
            toast.add({
                type: "error",
                description: "Please upload an equipment image.",
            });
            return;
        }

        setSubmitting(true);

        try {
            // Upload the image to ImgBB first
            const imageData = new FormData();
            imageData.append("image", image);

            const response = await fetch(
                `https://api.imgbb.com/1/upload?key=${process.env.NEXT_PUBLIC_IMGBB_API_KEY}`,
                { method: "POST", body: imageData }
            );
            const result = await response.json();

            if (!response.ok || !result.success) {
                toast.add({
                    type: "error",
                    description: "Image upload failed! Please try again.",
                });
                return;
            }


            
            const [cropId, cropName, category] = (
                formData.get("cropId") as string
            ).split("|");

            const totalKg = Number(formData.get('totalKg'));
            const minOrderKg = Number(formData.get('minOrderKg'));

            if (minOrderKg > totalKg) {
                toast.add({
                    type: 'error',
                    description: 'Min order cannot be greater than total kg'
                });
                return;
            }

            const newBatch = {
                ...Object.fromEntries(formData),
                totalKg: Number(formData.get("totalKg")),
                availableKg: Number(formData.get("totalKg")),
                pricePerKg: Number(formData.get("pricePerKg")),
                minOrderKg: Number(formData.get("minOrderKg")),
                deliveryCharge: Number(formData.get("deliveryCharge")),
                cropId,
                cropName,
                category,
                status: "open",
                image: result.data.url,
                createdAt: new Date(),
            } as CreateBatchInputType;


            console.log("New Batch from form:", newBatch);

            const postResult = await createBatch(newBatch);
            console.log("postResult", postResult);
            if (postResult.insertedId) {
                toast.add({
                    type: "success",
                    description: "Batch submitted for approval.",
                });

                form.reset();
                setImage(null);
                setPreview("");
            }


        } catch {
            toast.add({
                type: "error",
                description: "Something went wrong. Try Again Later!",
            });
        } finally {
            setSubmitting(false);
        }
    };


    return (
        <div className="mx-auto w-full max-w-5xl px-4 py-6 sm:px-6 sm:py-10 lg:px-8">
            {/* Page heading */}
            <div className="mb-6 sm:mb-8">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-[10px] font-bold tracking-[0.14em] text-emerald-700 uppercase">
                    <span className="size-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
                    Operator Dashboard
                </span>

                <div className="mt-3 flex items-center gap-3">

                    <div>
                        <h1 className="text-2xl font-extrabold tracking-tight text-stone-900 sm:text-3xl">
                            Add New Harvest Batch
                        </h1>
                        <p className="mt-0.5 text-xs text-stone-500 sm:text-sm">
                            Fill in the harvest details below to open pre-orders for buyers.
                        </p>
                    </div>
                </div>
            </div>

            <form
                onSubmit={handleSubmit}
                className="overflow-hidden rounded-2xl border border-emerald-200/80 bg-white shadow-sm shadow-emerald-900/5"
            >
                <div className="h-1.5 bg-linear-to-r from-emerald-600 via-teal-500 to-emerald-400" />

                <div className="p-5 sm:p-7 lg:p-8">
                    <FieldGroup className="gap-6">
                        {/* Basic details */}
                        <section className="grid gap-4 sm:grid-cols-2">
                            <Field>
                                <FieldLabel htmlFor="cropId" className="text-xs font-semibold text-stone-700 sm:text-sm">
                                    Crop
                                </FieldLabel>
                                <div className="relative">
                                    <select
                                        id="cropId"
                                        name="cropId"
                                        required
                                        defaultValue=""
                                        className={selectClass}>
                                        <option value="" disabled>
                                            Choose a crop
                                        </option>
                                        {allCropsThreeFields.map((crop) => (
                                            <option key={crop._id}
                                                value={`${crop._id}|${crop.name}|${crop.category}`}>
                                                {crop.name} ({crop.category})
                                            </option>
                                        ))}
                                    </select>
                                    <ChevronDown className="pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-stone-400" />
                                </div>
                            </Field>


                            <Field>
                                <FieldLabel htmlFor="title" className="text-xs font-semibold text-stone-700 sm:text-sm">
                                    Batch Title
                                </FieldLabel>
                                <Input
                                    id="title"
                                    name="title"
                                    type="text"
                                    placeholder="e.g. Fresh Rajshahi Himsagar Mangoes"
                                    required
                                    className={inputClass}
                                />
                            </Field>

                            <Field className="sm:col-span-2">
                                <FieldLabel htmlFor="description" className="text-xs font-semibold text-stone-700 sm:text-sm">
                                    Description
                                </FieldLabel>
                                <textarea
                                    id="description"
                                    name="description"
                                    placeholder="Describe the quality, harvest method, packaging, and what buyers should know..."
                                    required
                                    className={textareaClass}
                                />
                            </Field>

                            <Field>
                                <FieldLabel htmlFor="district" className="text-xs font-semibold text-stone-700 sm:text-sm">
                                    District
                                </FieldLabel>
                                <div className="relative">
                                    <MapPin className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-emerald-600" />
                                    <select id="district" name="district" required defaultValue="" className={`${selectClass} pl-10`}>
                                        <option value="" disabled>
                                            Select district
                                        </option>
                                        {districts.map((district) => (
                                            <option key={district} value={district}>
                                                {district}
                                            </option>
                                        ))}
                                    </select>
                                    <ChevronDown className="pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-stone-400" />
                                </div>
                            </Field>

                            <Field>
                                <FieldLabel htmlFor="harvestDate" className="text-xs font-semibold text-stone-700 sm:text-sm">
                                    Harvest Date
                                </FieldLabel>
                                <div className="relative">
                                    <CalendarDays className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-emerald-600" />
                                    <Input
                                        id="harvestDate"
                                        name="harvestDate"
                                        type="date"
                                        min={minHarvestDate}
                                        required
                                        className={`${inputClass} pl-10`}
                                    />
                                </div>
                                <FieldDescription className="text-xs text-stone-500">
                                    Must be a future date.
                                </FieldDescription>
                            </Field>
                        </section>

                        <div className="h-px bg-emerald-100/80" />

                        {/* Quantity & pricing */}
                        <section>
                            <h2 className="text-sm font-bold text-stone-900">Quantity & Pricing</h2>
                            <p className="mt-1 mb-4 text-xs text-stone-500">
                                All values must be positive numbers.
                            </p>

                            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                                <Field>
                                    <FieldLabel htmlFor="totalKg" className="text-xs font-semibold text-stone-700 sm:text-sm">
                                        Total Kg
                                    </FieldLabel>
                                    <Input
                                        id="totalKg"
                                        name="totalKg"
                                        type="number"
                                        min={1}
                                        step="0.5"
                                        placeholder="e.g. 500"
                                        required
                                        className={inputClass}
                                    />
                                </Field>

                                <Field>
                                    <FieldLabel htmlFor="pricePerKg" className="text-xs font-semibold text-stone-700 sm:text-sm">
                                        Price per Kg
                                    </FieldLabel>
                                    <div className="relative">
                                        <span className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-sm font-semibold text-emerald-600">
                                            ৳
                                        </span>
                                        <Input
                                            id="pricePerKg"
                                            name="pricePerKg"
                                            type="number"
                                            min={1}
                                            step="1"
                                            placeholder="0.00"
                                            required
                                            className={`${inputClass} pl-8`}
                                        />
                                    </div>
                                </Field>

                                <Field>
                                    <FieldLabel htmlFor="minOrderKg" className="text-xs font-semibold text-stone-700 sm:text-sm">
                                        Minimum Order (kg)
                                    </FieldLabel>
                                    <Input
                                        id="minOrderKg"
                                        name="minOrderKg"
                                        type="number"
                                        min={1}
                                        step="0.5"
                                        placeholder="e.g. 5"
                                        required
                                        className={inputClass}
                                    />
                                </Field>

                                <Field>
                                    <FieldLabel htmlFor="deliveryCharge" className="text-xs font-semibold text-stone-700 sm:text-sm">
                                        Delivery Charge
                                    </FieldLabel>
                                    <div className="relative">
                                        <span className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-sm font-semibold text-emerald-600">
                                            ৳
                                        </span>
                                        <Input
                                            id="deliveryCharge"
                                            name="deliveryCharge"
                                            type="number"
                                            min={0}
                                            step="1"
                                            placeholder="0.00"
                                            required
                                            className={`${inputClass} pl-8`}
                                        />
                                    </div>
                                </Field>
                            </div>
                        </section>

                        <div className="h-px bg-emerald-100/80" />

                        {/* Image upload */}
                        <section>
                            <h2 className="text-sm font-bold text-stone-900">Batch Image</h2>
                            <p className="mt-1 mb-4 text-xs text-stone-500">
                                Upload a clear photo of your harvest batch.
                            </p>

                            {preview ? (
                                <div className="flex flex-col gap-3 rounded-xl border-2 border-emerald-300 bg-emerald-50/70 p-3 sm:flex-row sm:items-center sm:p-4">
                                    <div
                                        style={{ backgroundImage: `url(${preview})` }}
                                        className="h-24 w-full shrink-0 rounded-lg border border-emerald-200 bg-white bg-cover bg-center sm:size-20"
                                    />

                                    <div className="min-w-0 flex-1">
                                        <p className="flex items-center gap-1.5 text-sm font-semibold text-stone-700">
                                            <Check className="size-4 text-emerald-600" aria-hidden="true" />
                                            Image selected
                                        </p>
                                        <p className="mt-0.5 truncate text-xs text-stone-500">{image?.name}</p>
                                    </div>

                                    <label
                                        htmlFor="batchImage"
                                        className="w-fit shrink-0 cursor-pointer rounded-lg border border-emerald-200 bg-white px-3 py-1.5 text-xs font-semibold text-emerald-700 transition-colors hover:bg-emerald-50"
                                    >
                                        Change Image
                                    </label>

                                    <input
                                        id="batchImage"
                                        type="file"
                                        accept="image/*"
                                        className="sr-only"
                                        onChange={handleImageChange}
                                    />
                                </div>
                            ) : (
                                <label
                                    htmlFor="batchImage"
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
                                        id="batchImage"
                                        type="file"
                                        accept="image/*"
                                        className="sr-only"
                                        onChange={handleImageChange}
                                    />
                                </label>
                            )}
                        </section>

                        <div className="h-px bg-emerald-100/80" />

                        {/* Operator details (read-only from session) */}
                        <section className="rounded-xl border border-stone-200 bg-stone-50/70 p-4 sm:p-5">
                            <div className="mb-4 flex items-center gap-2">
                                <span className="grid size-7 place-items-center rounded-lg bg-emerald-100 text-emerald-700">
                                    <UserRound className="size-4" aria-hidden="true" />
                                </span>
                                <div>
                                    <h2 className="text-sm font-bold text-stone-900">Operator Details</h2>
                                    <p className="text-xs text-stone-500">Auto-filled from your account (read-only)</p>
                                </div>
                            </div>

                            <div className="grid gap-4 sm:grid-cols-3">
                                <Field>
                                    <FieldLabel htmlFor="operatorName" className="text-xs font-semibold text-stone-700 sm:text-sm">
                                        Operator Name
                                    </FieldLabel>
                                    <Input
                                        id="operatorName"
                                        name="operatorName"
                                        value={session?.user.name ?? ""}
                                        readOnly
                                        className={readOnlyClass}
                                    />
                                </Field>

                                <Field>
                                    <FieldLabel htmlFor="operatorEmail" className="text-xs font-semibold text-stone-700 sm:text-sm">
                                        Operator Email
                                    </FieldLabel>
                                    <Input
                                        id="operatorEmail"
                                        name="operatorEmail"
                                        value={session?.user.email ?? ""}
                                        readOnly
                                        className={readOnlyClass}
                                    />
                                </Field>

                                <Field>
                                    <FieldLabel htmlFor="farmName" className="text-xs font-semibold text-stone-700 sm:text-sm">
                                        Farm Name
                                    </FieldLabel>
                                    <Input
                                        id="farmName"
                                        name="farmName"
                                        value={session?.user.farmName ?? ""}
                                        readOnly
                                        className={readOnlyClass}
                                    />
                                </Field>
                            </div>
                        </section>

                        {/* Status info */}
                        <div className="flex flex-col gap-2 rounded-xl border border-emerald-200 bg-emerald-50/60 p-4 sm:flex-row sm:items-center sm:justify-between">
                            <div>
                                <p className="text-sm font-semibold text-stone-800">Batch Status</p>
                                <p className="text-xs text-stone-600">
                                    Saved as <span className="font-semibold text-emerald-700">open</span> with available kg set to total kg.
                                </p>
                            </div>

                            <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-emerald-200 bg-white px-3 py-1 text-xs font-bold text-emerald-700">
                                <span className="size-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
                                Open
                            </span>
                        </div>

                        {/* Actions */}
                        <div className="flex flex-col-reverse gap-3 border-t border-stone-100 pt-6 sm:flex-row sm:items-center sm:justify-between">
                            <Link
                                href="/operator"
                                className="text-center text-sm font-semibold text-stone-500 transition-colors hover:text-stone-800"
                            >
                                Cancel
                            </Link>

                            <Button
                                type="submit"
                                disabled={submitting}
                                className="h-11 w-full cursor-pointer gap-2 rounded-xl bg-linear-to-r from-emerald-600 to-teal-600 px-5 text-sm font-bold text-white shadow-lg shadow-emerald-600/25 transition-all duration-200 hover:from-emerald-700 hover:to-teal-700 disabled:cursor-not-allowed sm:w-auto"
                            >
                                {submitting ? (
                                    <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                                ) : (
                                    <PlusCircle className="size-4" aria-hidden="true" />
                                )}
                                {submitting ? "Submitting..." : "Publish Batch"}
                            </Button>
                        </div>
                    </FieldGroup>
                </div>
            </form>
        </div>
    );
};

export default AddBatchCompo;
