

import { Package, Sprout } from "lucide-react";
import BatchesCard from "@/components/batchesCard";
import { getAllDistrictsofAllOpenBatches, getAllOpenBatches } from "@/lib/api/batches";
import { BatchType } from "@/lib/types/batchType";
import { CategoryFilter } from "./_components/category-filter";
import { DistrictFilter } from "./_components/district-filter";
import { SearchBatches } from "./_components/search-batches";
import { SortFilter } from "./_components/sort-filter";



interface BrowseBatchesPageProps {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}


const BrowseBatchesPage = async ({ searchParams }: BrowseBatchesPageProps) => {
    const queryObject = await searchParams;
    // console.log("deko",queryObject);
    const query = new URLSearchParams(queryObject as Record<string, string>).toString();
    // console.log("query from searchParams", query);


    const allOpenBatches: BatchType[] = await getAllOpenBatches(query);
    const allDistrictsofAllOpenBatches: BatchType[] = await getAllDistrictsofAllOpenBatches();


    return (
        <main className="flex-1 bg-emerald-50/40 bg-[radial-gradient(ellipse_at_top_right,rgba(16,185,129,0.10),transparent_50%),radial-gradient(ellipse_at_bottom_left,rgba(5,150,105,0.08),transparent_45%)]">
            <section className="mx-auto w-[92%] max-w-7xl py-8 sm:py-10 lg:py-12">
                {/* Header */}
                <div className="mb-8">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-white/80 px-3 py-1 text-[11px] font-bold tracking-[0.12em] text-emerald-700 uppercase shadow-sm">
                        <Sprout className="size-3.5" aria-hidden="true" />
                        Fresh From Local Farms
                    </span>
                    <h1 className="mt-4 text-2xl font-extrabold tracking-tight text-stone-900 sm:text-3xl lg:text-4xl">
                        Browse Harvest Batches
                    </h1>
                    <p className="mt-2 text-sm text-stone-500">
                        {allOpenBatches.length}{" "}
                        {allOpenBatches.length === 1 ? "batch" : "batches"}{" "}
                        from verified farmer groups. Pre-order fresh produce before it sells out!
                    </p>
                </div>

                {/* Search & filters */}
                <div className="mb-8 grid gap-3 rounded-2xl border border-emerald-200/80 bg-white p-3 shadow-sm shadow-emerald-900/5 sm:grid-cols-2 lg:grid-cols-[minmax(0,1fr)_13rem_13rem_13rem] items-center">
                    <SearchBatches />
                    <DistrictFilter allDistrictsofAllOpenBatches={allDistrictsofAllOpenBatches} />
                    <CategoryFilter />
                    <SortFilter />
                </div>

                {allOpenBatches.length === 0 ? (
                    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-emerald-300 bg-white/70 px-6 py-16 text-center">
                        <span className="grid size-14 place-items-center rounded-2xl bg-emerald-100 text-emerald-600">
                            <Package className="size-7" aria-hidden="true" />
                        </span>
                        <h2 className="mt-4 text-lg font-bold text-stone-900">
                            No harvest batches found
                        </h2>
                        <p className="mt-1 max-w-md text-sm text-stone-500">
                            No open harvest batches match your search. Try
                            adjusting your search or filters, or check back
                            soon for fresh harvests.
                        </p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        {allOpenBatches.map((batch) => (
                            <BatchesCard key={batch._id} batch={batch} />
                        ))}
                    </div>
                )}
            </section>
        </main>
    );
};

export default BrowseBatchesPage;
