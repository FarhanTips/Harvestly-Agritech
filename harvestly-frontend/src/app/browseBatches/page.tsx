

import { Package, Sprout } from "lucide-react";
import BatchesCard from "@/components/batchesCard";
import { getAllDistrictsofAllOpenBatches, getAllOpenBatches } from "@/lib/api/batches";
import { BatchType } from "@/lib/types/batchType";
import { CategoryFilter } from "./_components/category-filter";
import { DistrictFilter } from "./_components/district-filter";
import { SearchBatches } from "./_components/search-batches";
import { SortFilter } from "./_components/sort-filter";
import { Pagination, PaginationContent, PaginationItem } from "@/components/ui/pagination"
import Link from "next/link";



interface BrowseBatchesPageProps {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}


interface GetAllOpenBatchesProps {
    allOpenBatches: BatchType[];
    totalPages: number,
    totalBatches: number
}




const BrowseBatchesPage = async ({ searchParams }: BrowseBatchesPageProps) => {
    const queryObject = await searchParams;
    // console.log("deko",queryObject);
    const params = new URLSearchParams(queryObject as Record<string, string>);

    const currentPage = Number(params.get("page")) || 1;
    console.log("current page", currentPage);


    params.set("page", String(currentPage));
    const query = params.toString();
    console.log("query", query);
    const { allOpenBatches, totalPages, totalBatches }: GetAllOpenBatchesProps = await getAllOpenBatches(query);
    const allDistrictsofAllOpenBatches: BatchType[] = await getAllDistrictsofAllOpenBatches();


    const getPageUrl = (page: number) => {
        const newParams = new URLSearchParams(params.toString());

        newParams.set("page", String(page));

        return `/browseBatches?${newParams.toString()}`;
    };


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
                        {totalBatches}{" "}
                        {totalBatches < 2 ? "batch" : "batches"}{" "}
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
                    <div>
                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                            {allOpenBatches.map((batch) => (
                                <BatchesCard key={batch._id} batch={batch} />
                            ))}
                        </div>

                        <Pagination className="pt-34 pb-20">
                            <PaginationContent>
                                <PaginationItem>
                                    <Link href={getPageUrl(Math.max(1, currentPage - 1))}>
                                        {"≺ Previous"}
                                    </Link>
                                </PaginationItem>

                                {
                                    Array.from({ length: totalPages }, (_, i) => i + 1).map((elem: number, idx: number) =>
                                        <PaginationItem key={idx}>
                                            <Link href={getPageUrl(elem)} className=
                                                {`px-3 py-2 rounded-md mx-0.5 hover:bg-gray-100 hover:text-black ${currentPage === elem ? "bg-green-500 text-white" : ""}`}>
                                                {elem}
                                            </Link>
                                        </PaginationItem>

                                    )
                                }

                                <PaginationItem>
                                    <Link href={getPageUrl(Math.min(totalPages, currentPage + 1))}>
                                        {"Next ≻"}
                                    </Link>
                                </PaginationItem>
                            </PaginationContent>
                        </Pagination>
                    </div>
                )}
            </section>


        </main>
    );
};

export default BrowseBatchesPage;
