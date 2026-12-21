
'use client'
import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger, } from "@/components/ui/dialog";
import { Field, FieldDescription, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue, } from "@/components/ui/select";
import { ChangeEvent, SyntheticEvent, useState } from "react";
import { Check, ImagePlus, PlusCircle, Upload } from "lucide-react";
import { toast } from "@/components/ui/toast";
import { createCrop } from "@/lib/actions/crops";
import { CreateCropInputType } from "@/lib/types/cropType";
import { useRouter } from "next/navigation";




const inputClassName =
    "h-10 w-full min-w-0 rounded-xl border-stone-200 bg-stone-50/60 px-3.5 text-sm text-stone-900 shadow-none transition-colors placeholder:text-stone-400 focus-visible:border-emerald-500 focus-visible:ring-2 focus-visible:ring-emerald-100 sm:h-11 sm:text-sm";

export function AddCropsDialog() {
    const router = useRouter()

    const [open, setOpen] = useState(false);


    const [photo, setPhoto] = useState<File | null>(null);
    const [photoName, setPhotoName] = useState("");

    const resetPhoto = () => {
        setPhoto(null);
        setPhotoName("");
    };

    const handlePhotoChange = (e: ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        setPhoto(file ?? null);
        setPhotoName(file ? file.name : "");
    };

    const handleAddCrop = async (e: SyntheticEvent<HTMLFormElement>) => {
        e.preventDefault();

        const formData = new FormData(e.currentTarget);
        const crop: Record<string, string> = {};

        formData.forEach((value, key) => {
            crop[key] = value.toString();

        });

        console.log("crop from form", crop);

        const imageFile = photo;

        let imageUrl = "";

        setOpen(false);
        resetPhoto();

        try {
            // Upload image to ImgBB
            if (imageFile && imageFile.size > 0) {
                const imageData = new FormData();
                imageData.append("image", imageFile);

                const response = await fetch(
                    `https://api.imgbb.com/1/upload?key=${process.env.NEXT_PUBLIC_IMGBB_API_KEY}`,
                    {
                        method: "POST",
                        body: imageData,
                    }
                );

                const result = await response.json();

                if (!response.ok || !result.success) {
                    toast.add({
                        type: "error",
                        description: "Image upload failed!",
                    });
                    return;
                }

                imageUrl = result.data.url;

                const createCropResult = await createCrop({
                    ...crop,
                    cropImage: imageUrl,
                    isActive: true,
                    createdAt: new Date(),
                } as CreateCropInputType);


                console.log("result of create crop", createCropResult);


                if (createCropResult.insertedId) {
                    toast.add({
                        type: "success",
                        description: "Crop added successfully!",
                    });
                    router.refresh();

                }
                else {
                    toast.add({
                        type: "error",
                        description: "Failed to add crop!",
                    });
                }

            }
        } catch {
            toast.add({
                type: "error",
                description: "Something went wrong. Try Again Later!",
            });
            return;
        }


    }

    return (
        <Dialog
            open={open}
            onOpenChange={(isOpen) => {
                setOpen(isOpen);

                if (!isOpen) {
                    resetPhoto();
                }
            }}
        >
            <DialogTrigger
                render={
                    <Button className="h-10 cursor-pointer gap-2 rounded-xl bg-emerald-600 px-4 text-xs font-bold text-white shadow-lg shadow-emerald-600/25 hover:bg-emerald-700 sm:h-11 sm:text-sm">
                        <PlusCircle className="size-4" aria-hidden="true" />
                        Add Crop
                    </Button>
                }
            />

            <DialogContent className="max-h-[90dvh] gap-0 overflow-y-auto rounded-2xl p-0 sm:max-w-2xl">
                <form className="grid gap-5 p-5 sm:gap-6 sm:p-6" onSubmit={handleAddCrop}>
                    <DialogHeader className="gap-1 pr-8">
                        <DialogTitle className="text-base font-extrabold tracking-tight text-stone-900 sm:text-lg">
                            Add New Crop
                        </DialogTitle>
                    </DialogHeader>

                    <FieldGroup className="gap-3 sm:gap-4">
                        <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
                            <Field className="sm:col-span-2">
                                <FieldLabel htmlFor="name" className="text-xs font-semibold text-stone-700 sm:text-sm">
                                    Crop Name
                                </FieldLabel>
                                <Input
                                    id="name"
                                    name="name"
                                    placeholder="e.g. Himsagar Mango"
                                    required
                                    className={inputClassName}
                                />
                            </Field>

                            <Field>
                                <FieldLabel htmlFor="category" className="text-xs font-semibold text-stone-700 sm:text-sm">
                                    Category
                                </FieldLabel>
                                <Select name="category" required>
                                    <SelectTrigger
                                        id="category"
                                        className="h-10 w-full rounded-xl border-stone-200 bg-stone-50/60 px-3.5 text-sm text-stone-900 shadow-none focus-visible:border-emerald-500 focus-visible:ring-2 focus-visible:ring-emerald-100 data-placeholder:text-stone-400 sm:h-11"
                                    >
                                        <SelectValue placeholder="Select category" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="Fruit">Fruit</SelectItem>
                                        <SelectItem value="Vegetable">Vegetable</SelectItem>
                                        <SelectItem value="Rice & Grain">Rice & Grain</SelectItem>
                                        <SelectItem value="Fish">Fish</SelectItem>
                                        <SelectItem value="Honey & Dairy">Honey & Dairy</SelectItem>
                                        <SelectItem value="Spice">Spice</SelectItem>
                                    </SelectContent>
                                </Select>
                            </Field>

                            <Field>
                                <FieldLabel htmlFor="season" className="text-xs font-semibold text-stone-700 sm:text-sm">
                                    Season
                                </FieldLabel>
                                <Input
                                    id="season"
                                    name="season"
                                    placeholder="e.g. May to July"
                                    required
                                    className={inputClassName}
                                />
                            </Field>

                            <Field>
                                <FieldLabel htmlFor="cropPhoto" className="flex flex-wrap items-center gap-1.5 text-xs font-semibold text-stone-700 sm:gap-2 sm:text-sm">
                                    <ImagePlus className="size-4 shrink-0 text-emerald-600" aria-hidden="true" />
                                    Crop Image
                                    <span className="text-[10px] font-normal text-stone-400 sm:text-xs">(Mandatory)</span>
                                </FieldLabel>

                                {photoName ? (
                                    <div className="flex min-w-0 items-center gap-2 rounded-xl border-2 border-emerald-300 bg-emerald-50/70 p-2.5 sm:gap-3 sm:p-4">
                                        <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-white text-emerald-600 shadow-sm sm:size-10">
                                            <Check className="size-4 sm:size-5" aria-hidden="true" />
                                        </span>

                                        <div className="min-w-0 flex-1">
                                            <p className="text-xs font-semibold text-stone-700 sm:text-sm">Image selected!</p>
                                            <p className="truncate text-[10px] text-stone-500 sm:text-xs">{photoName}</p>
                                        </div>

                                        <label
                                            htmlFor="cropPhoto"
                                            className="shrink-0 cursor-pointer rounded-lg border border-emerald-200 bg-white px-2.5 py-1.5 text-[10px] font-semibold text-emerald-700 transition-colors hover:bg-emerald-50 sm:px-3 sm:text-xs"
                                        >
                                            Change
                                        </label>

                                        <input
                                            id="cropPhoto"
                                            type="file"
                                            accept="image/*"
                                            className="sr-only"
                                            onChange={handlePhotoChange}
                                        />
                                    </div>
                                ) : (
                                    <label
                                        htmlFor="cropPhoto"
                                        className="group flex min-w-0 cursor-pointer items-center gap-2.5 rounded-xl border-2 border-dashed border-emerald-200 bg-emerald-50/40 p-3 transition-colors hover:border-emerald-300 hover:bg-emerald-50/70 focus-within:border-emerald-400 focus-within:ring-2 focus-within:ring-emerald-100 sm:gap-3 sm:p-4"
                                    >
                                        <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-white text-emerald-600 shadow-sm transition-transform duration-200 group-hover:-translate-y-0.5 sm:size-10">
                                            <Upload className="size-4 sm:size-5" aria-hidden="true" />
                                        </span>
                                        <span className="min-w-0">
                                            <span className="block text-xs leading-snug font-semibold text-stone-700 sm:text-sm">Click to upload an image</span>
                                        </span>

                                        <input
                                            id="cropPhoto"
                                            type="file"
                                            accept="image/*"
                                            className="sr-only"
                                            onChange={handlePhotoChange}
                                            required
                                        />
                                    </label>
                                )}

                                <FieldDescription className="mt-1.5 text-[10px] text-stone-500 sm:mt-2 sm:text-xs">
                                    PNG or JPG
                                </FieldDescription>
                            </Field>

                            <Field className="sm:col-span-2">
                                <FieldLabel htmlFor="description" className="text-xs font-semibold text-stone-700 sm:text-sm">
                                    Description
                                </FieldLabel>
                                <Textarea
                                    id="description"
                                    name="description"
                                    placeholder="Write a short description about this crop..."
                                    rows={3}
                                    required
                                    className="min-h-24 rounded-xl border-stone-200 bg-stone-50/60 px-3.5 py-2.5 text-sm text-stone-900 shadow-none placeholder:text-stone-400 focus-visible:border-emerald-500 focus-visible:ring-2 focus-visible:ring-emerald-100"
                                />
                            </Field>
                        </div>
                    </FieldGroup>

                    <DialogFooter className="gap-2">
                        <DialogClose
                            render={
                                <Button
                                    type="button"
                                    variant="outline"
                                    className="h-10 w-full cursor-pointer rounded-xl border-stone-200 text-xs font-semibold text-stone-700 hover:border-emerald-200 hover:bg-emerald-50 sm:h-11 sm:w-auto sm:px-5 sm:text-sm"
                                >
                                    Cancel
                                </Button>
                            }
                        />
                        <Button
                            type="submit"
                            className="h-10 w-full cursor-pointer rounded-xl bg-emerald-600 px-4 text-xs font-bold text-white shadow-lg shadow-emerald-600/25 hover:bg-emerald-700 sm:h-11 sm:w-auto sm:px-5 sm:text-sm"
                        >
                            Sumbit
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
