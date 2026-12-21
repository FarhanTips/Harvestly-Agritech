

import { CalendarDays, Pencil, ShieldCheck, Sprout, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getAllCrops } from "@/lib/api/crops";
import { getSession } from "@/lib/core/server";
import { CropType } from "@/lib/types/cropType";
import { AddCropsDialog } from "./_components/addCropsDialog";
import { CropStatusSwitch } from "./_components/crop-status-switch";

const categoryStyles: Record<string, string> = {
    Fruit: "border-orange-200 bg-orange-50 text-orange-700",
    Vegetable: "border-emerald-200 bg-emerald-50 text-emerald-700",
    "Rice & Grain": "border-amber-200 bg-amber-50 text-amber-700",
    Fish: "border-sky-200 bg-sky-50 text-sky-700",
    "Honey & Dairy": "border-yellow-200 bg-yellow-50 text-yellow-700",
    Spice: "border-rose-200 bg-rose-50 text-rose-700",
};


const CcropsPage = async () => {
    const [session, allCrops] = await Promise.all([
        getSession(),
        getAllCrops() as Promise<CropType[]>,
    ]);
    const userRole = session?.user.userRole ?? "admin";

    return (
        <section className="mx-auto w-full max-w-6xl px-3 py-5 sm:px-6 sm:py-8 lg:px-8 lg:py-10">
            {/* Eyebrow */}
            <div className="mb-3">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-[11px] font-bold tracking-[0.12em] text-amber-700 uppercase">
                    <ShieldCheck className="size-3.5" aria-hidden="true" />
                    {userRole} Dashboard
                </span>
            </div>

            {/* Header */}
            <div className="flex flex-col gap-3 pb-10 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3">

                    <div>
                        <h1 className="text-xl font-extrabold tracking-tight text-stone-900 sm:text-2xl">
                            Manage Crops
                        </h1>
                        <p className="text-xs text-stone-500 sm:text-sm">
                            {allCrops.length} {allCrops.length === 1 ? "crop" : "crops"} listed
                        </p>
                    </div>
                </div>

                <AddCropsDialog />
            </div>

            {allCrops.length === 0 ? (
                <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-emerald-300 bg-emerald-50/40 px-6 py-14 text-center">
                    <span className="grid size-12 place-items-center rounded-2xl bg-emerald-100 text-emerald-600">
                        <Sprout className="size-6" aria-hidden="true" />
                    </span>
                    <h2 className="mt-3 text-base font-bold text-stone-900">
                        No crops found
                    </h2>
                    <p className="mt-1 text-sm text-stone-500">
                        Add your first crop to get started.
                    </p>
                </div>
            ) : (
                <>
                    {/* Desktop Table */}
                    <div className="hidden overflow-x-auto rounded-2xl border border-emerald-200/80 bg-white shadow-sm shadow-emerald-900/5 lg:block">
                        <table className="w-full min-w-215 text-left text-sm">
                            <thead className="bg-linear-to-r from-emerald-600 to-teal-600 text-xs font-bold tracking-wider text-white uppercase">
                                <tr>
                                    <th className="px-4 py-4">Image</th>
                                    <th className="px-4 py-4">Name</th>
                                    <th className="px-4 py-4">Category</th>
                                    <th className="px-4 py-4">Season</th>
                                    <th className="px-4 py-4">Status</th>
                                    <th className="px-4 py-4 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-emerald-100/70">
                                {allCrops.map((crop) => (
                                    <tr
                                        key={crop._id}
                                        className="transition-colors even:bg-emerald-50/25 hover:bg-emerald-50/70"
                                    >
                                        <td className="px-4 py-3">
                                            <img
                                                src={crop.cropImage}
                                                alt={crop.name}
                                                className="size-12 rounded-xl border border-emerald-100 bg-stone-100 object-cover ring-2 ring-emerald-50"
                                            />
                                        </td>
                                        <td className="px-4 py-3 font-bold text-stone-900">
                                            {crop.name}
                                        </td>
                                        <td className="px-4 py-3">
                                            <span
                                                className={`inline-flex rounded-full border px-2.5 py-0.5 text-xs font-semibold ${categoryStyles[crop.category] ?? "border-stone-200 bg-stone-100 text-stone-700"}`}
                                            >
                                                {crop.category}
                                            </span>
                                        </td>
                                        <td className="px-4 py-3">
                                            <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-200 bg-sky-50 px-2.5 py-0.5 text-xs font-medium text-sky-700">
                                                <CalendarDays className="size-3.5" aria-hidden="true" />
                                                {crop.season}
                                            </span>
                                        </td>
                                        <td className="px-4 py-3">
                                            <CropStatusSwitch crop={crop}/>
                                        </td>
                                        <td className="px-4 py-3">
                                            <div className="flex items-center justify-end gap-2">
                                                <Button
                                                    type="button"
                                                    variant="outline"
                                                    size="icon-sm"
                                                    className="cursor-pointer rounded-lg border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 hover:text-emerald-800"
                                                    aria-label={`Edit ${crop.name}`}
                                                >
                                                    <Pencil className="size-4" />
                                                </Button>
                                                <Button
                                                    type="button"
                                                    variant="destructive"
                                                    size="icon-sm"
                                                    className="cursor-pointer rounded-lg border border-rose-200 bg-rose-50 text-rose-600 hover:bg-rose-100"
                                                    aria-label={`Delete ${crop.name}`}
                                                >
                                                    <Trash2 className="size-4" />
                                                </Button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* Mobile & Tablet Cards */}
                    <div className="grid gap-4  lg:hidden">
                        {allCrops.map((crop) => (
                            <article
                                key={crop._id}
                                className={`overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm ${crop.isActive
                                    ? "border-t-4 border-t-emerald-500"
                                    : "border-t-4 border-t-rose-400"
                                    }`}
                            >
                                <div className="flex items-center gap-3 p-4">
                                    <img
                                        src={crop.cropImage}
                                        alt={crop.name}
                                        className="size-14 shrink-0 rounded-xl border border-emerald-100 bg-stone-100 object-cover ring-2 ring-emerald-50"
                                    />
                                    <div className="min-w-0 flex-1">
                                        <h2 className="truncate text-sm font-bold text-stone-900">
                                            {crop.name}
                                        </h2>
                                        <div className="mt-1.5 flex flex-wrap items-center gap-1.5 text-xs">
                                            <span
                                                className={`rounded-full border px-2 py-0.5 font-semibold ${categoryStyles[crop.category] ?? "border-stone-200 bg-stone-100 text-stone-700"}`}
                                            >
                                                {crop.category}
                                            </span>
                                            <span className="inline-flex items-center gap-1 rounded-full border border-sky-200 bg-sky-50 px-2 py-0.5 font-medium text-sky-700">
                                                <CalendarDays className="size-3" aria-hidden="true" />
                                                {crop.season}
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                <div
                                    className={`flex items-center justify-between border-t px-4 py-3 ${crop.isActive
                                        ? "border-emerald-100 bg-emerald-50/40"
                                        : "border-rose-100 bg-rose-50/35"
                                        }`}
                                >
                                    <CropStatusSwitch crop={crop}/>

                                    <div className="flex items-center gap-2">
                                        <Button
                                            type="button"
                                            variant="outline"
                                            size="icon-sm"
                                            className="cursor-pointer rounded-lg border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 hover:text-emerald-800"
                                            aria-label={`Edit ${crop.name}`}
                                        >
                                            <Pencil className="size-4" />
                                        </Button>
                                        <Button
                                            type="button"
                                            variant="destructive"
                                            size="icon-sm"
                                            className="cursor-pointer rounded-lg border border-rose-200 bg-rose-50 text-rose-600 hover:bg-rose-100"
                                            aria-label={`Delete ${crop.name}`}
                                        >
                                            <Trash2 className="size-4" />
                                        </Button>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                </>
            )}
        </section>
    );
};

export default CcropsPage;

