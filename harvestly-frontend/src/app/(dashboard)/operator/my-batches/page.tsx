

import Link from "next/link";
import { Ban, CalendarDays, ClipboardList, Package, Pencil, PlusCircle, Store, Trash2, Truck, } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getMyAllBatches } from "@/lib/api/batches";
import { getSession } from "@/lib/core/server";
import { BatchType } from "@/lib/types/batchType";
import { DeleteBatchDialog } from "./_components/deleteBatchDialog";

const categoryStyles: Record<string, string> = {
    Fruit: "border-orange-200 bg-orange-50 text-orange-700",
    Vegetable: "border-emerald-200 bg-emerald-50 text-emerald-700",
    "Rice & Grain": "border-amber-200 bg-amber-50 text-amber-700",
    Fish: "border-sky-200 bg-sky-50 text-sky-700",
    "Honey & Dairy": "border-yellow-200 bg-yellow-50 text-yellow-700",
    Spice: "border-rose-200 bg-rose-50 text-rose-700",
};

const statusMeta: Record<
    BatchType["status"],
    { label: string; badge: string; dot: string; border: string; footer: string }
> = {
    open: {
        label: "Open",
        badge: "border-emerald-200 bg-emerald-50 text-emerald-700",
        dot: "bg-emerald-500",
        border: "border-t-emerald-500",
        footer: "border-emerald-100 bg-emerald-50/40",
    },
    dispatched: {
        label: "Dispatched",
        badge: "border-sky-200 bg-sky-50 text-sky-700",
        dot: "bg-sky-500",
        border: "border-t-sky-500",
        footer: "border-sky-100 bg-sky-50/40",
    },
    delivered: {
        label: "Delivered",
        badge: "border-teal-200 bg-teal-50 text-teal-700",
        dot: "bg-teal-500",
        border: "border-t-teal-500",
        footer: "border-teal-100 bg-teal-50/40",
    },
    cancelled: {
        label: "Cancelled",
        badge: "border-rose-200 bg-rose-50 text-rose-700",
        dot: "bg-rose-500",
        border: "border-t-rose-400",
        footer: "border-rose-100 bg-rose-50/35",
    },
};

const MyBatchesPage = async () => {
    const [session, myAllBatches] = await Promise.all([
        getSession(),
        getMyAllBatches() as Promise<BatchType[]>,
    ]);
    const userRole = session?.user.userRole ?? "operator";

    return (
        <section className="mx-auto w-full max-w-7xl px-3 py-5 sm:px-6 sm:py-8 lg:px-8 lg:py-10">
            {/* Eyebrow */}
            <div className="mb-3">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-[11px] font-bold tracking-[0.12em] text-emerald-700 uppercase">
                    <Store className="size-3.5" aria-hidden="true" />
                    {userRole} Dashboard
                </span>
            </div>

            {/* Header */}
            <div className="flex flex-col gap-3 pb-10 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-xl font-extrabold tracking-tight text-stone-900 sm:text-2xl">
                        My Batches
                    </h1>
                    <p className="text-xs text-stone-500 sm:text-sm">
                        {myAllBatches.length} {myAllBatches.length === 1 ? "batch" : "batches"} listed
                    </p>
                </div>

                <Link
                    href="/operator/addBatch"
                    className="inline-flex h-10 w-fit items-center gap-2 rounded-xl bg-emerald-600 px-4 text-xs font-bold text-white shadow-lg shadow-emerald-600/25 transition-colors hover:bg-emerald-700 sm:h-11 sm:text-sm"
                >
                    <PlusCircle className="size-4" aria-hidden="true" />
                    Add Batch
                </Link>
            </div>

            {myAllBatches.length === 0 ? (
                <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-emerald-300 bg-emerald-50/40 px-6 py-14 text-center">
                    <span className="grid size-12 place-items-center rounded-2xl bg-emerald-100 text-emerald-600">
                        <Package className="size-6" aria-hidden="true" />
                    </span>
                    <h2 className="mt-3 text-base font-bold text-stone-900">
                        No batches found
                    </h2>
                    <p className="mt-1 text-sm text-stone-500">
                        Add your first harvest batch to get started.
                    </p>
                </div>
            ) : (
                <>
                    {/* Desktop Table */}
                    <div className="hidden overflow-x-auto rounded-2xl border border-emerald-200/80 bg-white shadow-sm shadow-emerald-900/5 lg:block">
                        <table className="w-full min-w-250 text-left text-sm">
                            <thead className="bg-linear-to-r from-emerald-600 to-teal-600 text-xs font-bold tracking-wider text-white uppercase">
                                <tr>
                                    <th className="px-4 py-4">Image</th>
                                    <th className="px-4 py-4">Title</th>
                                    <th className="px-4 py-4">Crop</th>
                                    <th className="px-4 py-4">Harvest Date</th>
                                    <th className="px-4 py-4">Sold / Total</th>
                                    <th className="px-4 py-4">Price / Kg</th>
                                    <th className="px-4 py-4">Status</th>
                                    <th className="px-4 py-4 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-emerald-100/70">
                                {myAllBatches.map((batch) => {
                                    const soldKg = batch.totalKg - batch.availableKg;
                                    const status = statusMeta[batch.status] ?? statusMeta.open;

                                    return (
                                        <tr
                                            key={batch._id}
                                            className="transition-colors even:bg-emerald-50/25 hover:bg-emerald-50/70"
                                        >
                                            <td className="px-4 py-3">
                                                <div
                                                    role="img"
                                                    aria-label={batch.title}
                                                    className="size-12 rounded-xl border border-emerald-100 bg-stone-100 bg-cover bg-center ring-2 ring-emerald-50"
                                                    style={{ backgroundImage: `url("${batch.image}")` }}
                                                />
                                            </td>
                                            <td className="px-4 py-3 font-bold text-stone-900">
                                                {batch.title}
                                            </td>
                                            <td className="px-4 py-3">
                                                <span
                                                    className={`inline-flex whitespace-nowrap rounded-full border px-2.5 py-0.5 text-xs font-semibold ${categoryStyles[batch.category] ?? "border-stone-200 bg-stone-100 text-stone-700"}`}
                                                >
                                                    {batch.cropName}
                                                </span>
                                            </td>
                                            <td className="px-4 py-3">
                                                <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-sky-200 bg-sky-50 px-2.5 py-0.5 text-xs font-medium text-sky-700">
                                                    <CalendarDays className="size-3.5" aria-hidden="true" />
                                                    {batch.harvestDate}
                                                </span>
                                            </td>
                                            <td className="px-4 py-3 whitespace-nowrap font-medium text-stone-700">
                                                {soldKg} / {batch.totalKg} kg
                                            </td>
                                            <td className="px-4 py-3 whitespace-nowrap font-bold text-emerald-700">
                                                ৳{batch.pricePerKg}
                                            </td>
                                            <td className="px-4 py-3">
                                                <span
                                                    className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-0.5 text-xs font-semibold ${status.badge}`}
                                                >
                                                    <span className={`size-1.5 rounded-full ${status.dot}`} />
                                                    {status.label}
                                                </span>
                                            </td>
                                            <td className="px-4 py-3">
                                                <div className="flex flex-wrap items-center justify-end gap-1.5">
                                                    <Button
                                                        type="button"
                                                        variant="outline"
                                                        size="xs"
                                                        className="cursor-pointer rounded-lg border-stone-200 bg-white text-stone-700 hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-700"
                                                    >
                                                        <ClipboardList className="size-3.5" />
                                                        Orders
                                                    </Button>
                                                    <Button
                                                        type="button"
                                                        variant="outline"
                                                        size="icon-xs"
                                                        className="cursor-pointer rounded-lg border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                                                        aria-label={`Edit ${batch.title}`}
                                                    >
                                                        <Pencil className="size-3.5" />
                                                    </Button>
                                                    <Button
                                                        type="button"
                                                        variant="outline"
                                                        size="xs"
                                                        className="cursor-pointer rounded-lg border-sky-200 bg-sky-50 text-sky-700 hover:bg-sky-100"
                                                    >
                                                        <Truck className="size-3.5" />
                                                        Dispatch
                                                    </Button>
                                                    <Button
                                                        type="button"
                                                        variant="outline"
                                                        size="xs"
                                                        className="cursor-pointer rounded-lg border-amber-200 bg-amber-50 text-amber-700 hover:bg-amber-100"
                                                    >
                                                        <Ban className="size-3.5" />
                                                        Cancel
                                                    </Button>

                                                    <DeleteBatchDialog batchId={batch._id}></DeleteBatchDialog>
                                                </div>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>

                    {/* Mobile & Tablet Cards */}
                    <div className="grid gap-4 sm:grid-cols-2 lg:hidden">
                        {myAllBatches.map((batch) => {
                            const soldKg = batch.totalKg - batch.availableKg;
                            const status = statusMeta[batch.status] ?? statusMeta.open;

                            return (
                                <article
                                    key={batch._id}
                                    className={`overflow-hidden rounded-2xl border border-stone-200 border-t-4 bg-white shadow-sm ${status.border}`}
                                >
                                    <div className="flex items-start gap-3 p-4">
                                        <div
                                            role="img"
                                            aria-label={batch.title}
                                            className="size-14 shrink-0 rounded-xl border border-emerald-100 bg-stone-100 bg-cover bg-center ring-2 ring-emerald-50"
                                            style={{ backgroundImage: `url("${batch.image}")` }}
                                        />
                                        <div className="min-w-0 flex-1">
                                            <div className="flex items-start justify-between gap-2">
                                                <h2 className="truncate text-sm font-bold text-stone-900">
                                                    {batch.title}
                                                </h2>
                                                <span
                                                    className={`inline-flex shrink-0 items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-semibold ${status.badge}`}
                                                >
                                                    <span className={`size-1.5 rounded-full ${status.dot}`} />
                                                    {status.label}
                                                </span>
                                            </div>
                                            <div className="mt-1.5 flex flex-wrap items-center gap-1.5 text-xs">
                                                <span
                                                    className={`rounded-full border px-2 py-0.5 font-semibold ${categoryStyles[batch.category] ?? "border-stone-200 bg-stone-100 text-stone-700"}`}
                                                >
                                                    {batch.cropName}
                                                </span>
                                                <span className="inline-flex items-center gap-1 rounded-full border border-sky-200 bg-sky-50 px-2 py-0.5 font-medium text-sky-700">
                                                    <CalendarDays className="size-3" aria-hidden="true" />
                                                    {batch.harvestDate}
                                                </span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-2 gap-2 border-t border-stone-100 px-4 py-2.5 text-xs">
                                        <div>
                                            <p className="text-stone-400">Sold / Total</p>
                                            <p className="font-semibold text-stone-800">
                                                {soldKg} / {batch.totalKg} kg
                                            </p>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-stone-400">Price / Kg</p>
                                            <p className="font-bold text-emerald-700">৳{batch.pricePerKg}</p>
                                        </div>
                                    </div>

                                    <div className={`border-t px-4 py-3 ${status.footer}`}>
                                        <div className="flex flex-wrap items-center justify-end gap-1.5">
                                            <Button
                                                type="button"
                                                variant="outline"
                                                size="xs"
                                                className="cursor-pointer rounded-lg border-stone-200 bg-white text-stone-700 hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-700"
                                            >
                                                <ClipboardList className="size-3.5" />
                                                Orders
                                            </Button>
                                            <Button
                                                type="button"
                                                variant="outline"
                                                size="icon-xs"
                                                className="cursor-pointer rounded-lg border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                                                aria-label={`Edit ${batch.title}`}
                                            >
                                                <Pencil className="size-3.5" />
                                            </Button>
                                            <Button
                                                type="button"
                                                variant="outline"
                                                size="xs"
                                                className="cursor-pointer rounded-lg border-sky-200 bg-sky-50 text-sky-700 hover:bg-sky-100"
                                            >
                                                <Truck className="size-3.5" />
                                                Dispatch
                                            </Button>
                                            <Button
                                                type="button"
                                                variant="outline"
                                                size="xs"
                                                className="cursor-pointer rounded-lg border-amber-200 bg-amber-50 text-amber-700 hover:bg-amber-100"
                                            >
                                                <Ban className="size-3.5" />
                                                Cancel
                                            </Button>

                                            <DeleteBatchDialog batchId={batch._id}></DeleteBatchDialog>
                                        </div>
                                    </div>
                                </article>
                            );
                        })}
                    </div>
                </>
            )}
        </section>
    );
};

export default MyBatchesPage;




