

import Link from "next/link";
import { ArrowRight, Sprout } from "lucide-react";
import { getAllOpenBatches } from "@/lib/api/batches";
import { BatchType } from "@/lib/types/batchType";
import BatchesCard from "../batchesCard";

const DynamicBatches = async () => {
    const sixLatestOpenBatches: BatchType[] = await getAllOpenBatches(
        `sort=newest&limit=6`
    );

    return (
        <section className="mx-auto w-[92%] max-w-6xl pt-12 pb-16 lg:pt-20 lg:pb-24">
            {/* Section Header */}
            <div className="flex flex-col gap-5 border-b border-slate-200/80 pb-6 sm:flex-row sm:items-end sm:justify-between">
                <div className="mx-auto max-w-xl text-center sm:mx-0 sm:text-left">
                    <span className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-[10px] font-semibold tracking-[0.14em] text-emerald-700 uppercase ring-1 ring-emerald-200/70">
                        <span className="relative flex size-1.5" aria-hidden="true">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                            <span className="relative inline-flex size-1.5 rounded-full bg-emerald-600" />
                        </span>
                        Fresh Harvests
                    </span>

                    <h2 className="mt-3 text-2xl font-bold tracking-[-0.02em] text-slate-900 sm:text-3xl md:text-4xl">
                        Latest Batches
                    </h2>
                    <p className="mt-3 text-xs md:text-sm leading-relaxed text-slate-500">
                        Reserve fresh produce directly from local farmers before harvest day
                    </p>
                </div>

                <Link
                    href="/browseBatches"
                    className="group mx-auto inline-flex shrink-0 items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-2.5 text-xs font-semibold text-slate-800 shadow-[0_1px_2px_rgba(15,23,42,0.05)] transition-all duration-200 hover:border-emerald-300 hover:bg-emerald-50/70 hover:text-emerald-700 sm:mx-0"
                >
                    View All Batches
                    <ArrowRight
                        className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                        aria-hidden="true"
                    />
                </Link>
            </div>

            {/* Compact Responsive Grid */}
            {sixLatestOpenBatches.length > 0 ? (
                <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
                    {sixLatestOpenBatches.map((batch) => (
                        <BatchesCard key={batch._id} batch={batch} />
                    ))}
                </div>
            ) : (
                <div className="mt-8 flex flex-col items-center justify-center rounded-2xl border border-dashed border-emerald-200/80 bg-linear-to-b from-emerald-50/40 to-white px-6 py-14 text-center">
                    <div className="mb-3 flex size-11 items-center justify-center rounded-full bg-emerald-100/70 text-emerald-600 ring-1 ring-emerald-200/60">
                        <Sprout className="size-5" aria-hidden="true" />
                    </div>
                    <p className="text-sm font-semibold text-slate-800">
                        No open batches right now
                    </p>
                    <p className="mt-1 max-w-xs text-xs leading-relaxed text-slate-500">
                        New harvests are added regularly. Check back soon to reserve fresh produce.
                    </p>
                </div>
            )}
        </section>
    );
};

export default DynamicBatches;




