

import { CalendarDays, Package, ShieldCheck } from "lucide-react";
import { getAllBatches } from "@/lib/api/batches";
import { BatchType } from "@/lib/types/batchType";
import { categoryStyles, statusMeta } from "../../_components/shared/batch-styles";
import { StatusFilter } from "./_components/status-filter";


interface AllBatchesPageProps {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}


const AllBatchesPage = async ({ searchParams }: AllBatchesPageProps) => {
    const queryObject = await searchParams;
    // console.log("deko",queryObject);
    const query = new URLSearchParams(queryObject as Record<string, string>).toString();
    // console.log("query from searchParams", query);


    const allBatches: BatchType[] = await getAllBatches(query);
    const userRole = "admin";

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
            <div className="flex flex-col gap-3 pb-8 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-xl font-extrabold tracking-tight text-stone-900 sm:text-2xl">
                        All Batches
                    </h1>
                    <p className="text-xs text-stone-500 sm:text-sm">
                        {allBatches.length} {allBatches.length === 1 ? "batch" : "batches"} listed
                    </p>
                </div>

                <StatusFilter />
            </div>

            {allBatches.length === 0 ? (
                <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-emerald-300 bg-emerald-50/40 px-6 py-14 text-center">
                    <span className="grid size-12 place-items-center rounded-2xl bg-emerald-100 text-emerald-600">
                        <Package className="size-6" aria-hidden="true" />
                    </span>
                    <h2 className="mt-3 text-base font-bold text-stone-900">
                        No batches found
                    </h2>
                    <p className="mt-1 text-sm text-stone-500">
                        There are no batches to display yet.
                    </p>
                </div>
            ) : (
                <>
                    {/* Desktop Table */}
                    <div className="hidden overflow-x-auto rounded-2xl border border-emerald-200/80 bg-white shadow-sm shadow-emerald-900/5 lg:block">
                        <table className="w-full min-w-215 text-left text-sm">
                            <thead className="bg-linear-to-r from-emerald-600 to-teal-600 text-xs font-bold tracking-wider text-white uppercase">
                                <tr>
                                    <th className="px-4 py-4">Operator</th>
                                    <th className="px-4 py-4">Crop</th>
                                    <th className="px-4 py-4">Category</th>
                                    <th className="px-4 py-4">Harvest Date</th>
                                    <th className="px-4 py-4">Sold / Total</th>
                                    <th className="px-4 py-4">Status</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-emerald-100/70">
                                {allBatches.map((batch) => {
                                    const soldKg = batch.totalKg - batch.availableKg;
                                    const status = statusMeta[batch.status] ?? statusMeta.open;

                                    return (
                                        <tr
                                            key={batch._id}
                                            className="transition-colors even:bg-emerald-50/25 hover:bg-emerald-50/70"
                                        >
                                            <td className="px-4 py-3">
                                                <p className="font-bold text-stone-900">
                                                    {batch.operatorName}
                                                </p>
                                                <p className="text-xs text-stone-500">
                                                    {batch.operatorEmail}
                                                </p>
                                            </td>
                                            <td className="px-4 py-3 font-bold text-stone-900">
                                                {batch.cropName}
                                            </td>
                                            <td className="px-4 py-3">
                                                <span
                                                    className={`inline-flex rounded-full border px-2.5 py-0.5 text-xs font-semibold ${categoryStyles[batch.category] ?? "border-stone-200 bg-stone-100 text-stone-700"}`}
                                                >
                                                    {batch.category}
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
                                            <td className="px-4 py-3">
                                                <span
                                                    className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-0.5 text-xs font-semibold capitalize ${status.badge}`}
                                                >
                                                    <span className={`size-1.5 rounded-full ${status.dot}`} />
                                                    {batch.status}
                                                </span>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>

                    {/* Mobile & Tablet Cards */}
                    <div className="grid gap-4 sm:grid-cols-2 lg:hidden">
                        {allBatches.map((batch) => {
                            const soldKg = batch.totalKg - batch.availableKg;
                            const status = statusMeta[batch.status] ?? statusMeta.open;

                            return (
                                <article
                                    key={batch._id}
                                    className={`overflow-hidden rounded-2xl border border-stone-200 border-t-4 bg-white shadow-sm ${status.border}`}
                                >
                                    <div className="p-4">
                                        <div className="flex items-start justify-between gap-2">
                                            <div className="min-w-0">
                                                <h2 className="truncate text-sm font-bold text-stone-900">
                                                    {batch.operatorName}
                                                </h2>
                                                <p className="truncate text-xs text-stone-500">
                                                    {batch.operatorEmail}
                                                </p>
                                            </div>
                                            <span
                                                className={`inline-flex shrink-0 items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-semibold capitalize ${status.badge}`}
                                            >
                                                <span className={`size-1.5 rounded-full ${status.dot}`} />
                                                {batch.status}
                                            </span>
                                        </div>

                                        <div className="mt-3 border-t border-stone-100 pt-3">
                                            <p className="text-sm font-bold text-stone-900">
                                                {batch.cropName}
                                            </p>
                                            <span
                                                className={`mt-1.5 inline-flex rounded-full border px-2 py-0.5 text-xs font-semibold ${categoryStyles[batch.category] ?? "border-stone-200 bg-stone-100 text-stone-700"}`}
                                            >
                                                {batch.category}
                                            </span>
                                        </div>
                                    </div>

                                    <div
                                        className={`flex flex-wrap items-center justify-between gap-2 border-t px-4 py-3 text-xs ${status.footer}`}
                                    >
                                        <span className="inline-flex items-center gap-1 rounded-full border border-sky-200 bg-sky-50 px-2 py-0.5 font-medium text-sky-700">
                                            <CalendarDays className="size-3" aria-hidden="true" />
                                            {batch.harvestDate}
                                        </span>
                                        <p className="font-semibold text-stone-800">
                                            <span className="font-normal text-stone-500">
                                                Sold / Total:
                                            </span>{" "}
                                            {soldKg} / {batch.totalKg} kg
                                        </p>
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

export default AllBatchesPage;
