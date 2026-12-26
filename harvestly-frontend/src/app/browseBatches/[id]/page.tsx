import Link from "next/link";
import { notFound } from "next/navigation";
import {
    ArrowLeft,
    CalendarDays,
    Mail,
    MapPin,
    Package,
    ShoppingBag,
    Sprout,
    Store,
    Truck,
    User,
} from "lucide-react";
import { getBatchById } from "@/lib/api/batches";
import { BatchType } from "@/lib/types/batchType";
import { getSession } from "@/lib/core/server";

interface BatchDetailsPageProps {
    params: Promise<{ id: string }>;
}

const BatchDetailsPage = async ({ params }: BatchDetailsPageProps) => {
    const { id } = await params;
    const batch: BatchType = await getBatchById(id);

    if (!batch) notFound();

    const isSoldOut = batch.availableKg <= 0;
    const bookedKg = batch.totalKg - batch.availableKg;
    const bookedPercent = batch.totalKg > 0
        ? Math.min(100, Math.round((bookedKg / batch.totalKg) * 100))
        : 0;

    const session = await getSession();
    const nonBuyer = session?.user?.userRole !== "user" ? true : false;

    return (
        <main className="flex-1 bg-emerald-50/40 bg-[radial-gradient(ellipse_at_top_right,rgba(16,185,129,0.10),transparent_50%),radial-gradient(ellipse_at_bottom_left,rgba(5,150,105,0.08),transparent_45%)]">
            <section className="mx-auto w-[92%] max-w-7xl py-8 sm:py-10 lg:py-12">
                <Link
                    href="/browseBatches"
                    className="mb-6 inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-800 transition-colors hover:text-emerald-600"
                >
                    <ArrowLeft className="size-4" aria-hidden="true" />
                    Back to Browse Batches
                </Link>

                <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:gap-8">
                    {/* Left: Image, description & harvest table */}
                    <div className="flex flex-col gap-6">
                        {/* Large image */}
                        <div className="relative aspect-4/3 w-full overflow-hidden rounded-2xl border border-emerald-200/80 bg-stone-100 shadow-[0_16px_36px_rgba(6,78,59,0.09)] sm:aspect-video">
                            <div
                                role="img"
                                aria-label={batch.title}
                                className="size-full bg-cover bg-center"
                                style={{
                                    backgroundImage: `url("${batch.image}")`,
                                }}
                            />
                            <div className="absolute inset-0 bg-linear-to-t from-black/35 via-transparent to-black/10" />

                            <span className="absolute top-3 left-3 rounded-2xl border border-white/30 bg-white/90 px-2.5 py-1 text-[10px] font-bold tracking-wide text-stone-800 shadow-sm backdrop-blur-md">
                                {batch.cropName}
                            </span>

                            <span
                                className={`absolute top-3 right-3 rounded-2xl border px-3 py-1 text-[10px] font-semibold uppercase tracking-widest shadow-sm backdrop-blur-md ${isSoldOut
                                    ? "border-rose-200 bg-rose-50 text-rose-700"
                                    : "border-emerald-200 bg-emerald-50 text-emerald-700"
                                    }`}
                            >
                                {isSoldOut ? "Sold Out" : "Available"}
                            </span>
                        </div>

                        {/* Title, badges & description */}
                        <div className="rounded-2xl border border-emerald-200/80 bg-white p-5 shadow-sm shadow-emerald-900/5 sm:p-6">
                            <div className="flex flex-wrap items-center gap-2">
                                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-800">
                                    <Sprout className="size-3.5" aria-hidden="true" />
                                    {batch.cropName}
                                </span>
                                <span className="rounded-full border border-stone-200 bg-stone-50 px-3 py-1 text-xs font-semibold text-stone-600">
                                    {batch.category}
                                </span>
                            </div>

                            <h1 className="mt-4 text-2xl font-extrabold tracking-tight text-stone-900 sm:text-3xl">
                                {batch.title}
                            </h1>

                            <p className="mt-3 text-sm leading-relaxed text-stone-600 sm:text-[15px]">
                                {batch.description}
                            </p>
                        </div>

                        {/* Batch & Harvest Details Table */}
                        <div className="overflow-hidden rounded-2xl border border-emerald-200/80 bg-white shadow-sm shadow-emerald-900/5">
                            <div className="border-b border-stone-100 px-5 py-4 sm:px-6">
                                <h2 className="text-sm font-bold uppercase tracking-[0.12em] text-emerald-700">
                                    Batch & Harvest Details
                                </h2>
                            </div>
                            <div className="overflow-x-auto">
                                <table className="w-full text-left text-sm">
                                    <tbody className="divide-y divide-stone-100">
                                        <tr className="hover:bg-stone-50/60">
                                            <th className="w-2/5 px-5 py-3.5 font-medium text-stone-500 sm:px-6">
                                                <span className="inline-flex items-center gap-2">
                                                    <Sprout className="size-4 text-emerald-700" aria-hidden="true" />
                                                    Crop Name
                                                </span>
                                            </th>
                                            <td className="px-5 py-3.5 font-semibold text-stone-900 sm:px-6">
                                                {batch.cropName}
                                            </td>
                                        </tr>
                                        <tr className="hover:bg-stone-50/60">
                                            <th className="px-5 py-3.5 font-medium text-stone-500 sm:px-6">
                                                Category
                                            </th>
                                            <td className="px-5 py-3.5 font-semibold text-stone-900 sm:px-6">
                                                {batch.category}
                                            </td>
                                        </tr>
                                        <tr className="hover:bg-stone-50/60">
                                            <th className="px-5 py-3.5 font-medium text-stone-500 sm:px-6">
                                                <span className="inline-flex items-center gap-2">
                                                    <MapPin className="size-4 text-emerald-700" aria-hidden="true" />
                                                    District
                                                </span>
                                            </th>
                                            <td className="px-5 py-3.5 font-semibold text-stone-900 sm:px-6">
                                                {batch.district}
                                            </td>
                                        </tr>
                                        <tr className="hover:bg-stone-50/60">
                                            <th className="px-5 py-3.5 font-medium text-stone-500 sm:px-6">
                                                <span className="inline-flex items-center gap-2">
                                                    <CalendarDays className="size-4 text-emerald-700" aria-hidden="true" />
                                                    Harvest Date
                                                </span>
                                            </th>
                                            <td className="px-5 py-3.5 font-semibold text-stone-900 sm:px-6">
                                                {batch.harvestDate}
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>

                    {/* Right: Price, harvest allocation, order table & operator table */}
                    <div className="flex flex-col gap-6">
                        {/* Price, Allocation & Pre-order */}
                        <div className="rounded-2xl border border-emerald-200/80 bg-white p-5 shadow-sm shadow-emerald-900/5 sm:p-6">
                            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-stone-400">
                                Price per kg
                            </p>
                            <div className="mt-1 flex items-baseline gap-1">
                                <span className="text-3xl font-extrabold tracking-tight text-stone-950 sm:text-4xl">
                                    ৳ {batch.pricePerKg}
                                </span>
                                <span className="text-sm font-medium text-stone-400">
                                    / kg
                                </span>
                            </div>

                            {/* Harvest allocation progress bar */}
                            <div className="mt-5 border-t border-stone-100 pt-5">
                                <div className="mb-2 flex items-center justify-between gap-2">
                                    <span className="flex items-center gap-1.5 text-xs font-semibold text-stone-600">
                                        <Package className="size-4 text-emerald-700" aria-hidden="true" />
                                        Harvest allocation
                                    </span>
                                    <span className="text-xs font-bold tabular-nums text-emerald-800">
                                        {bookedPercent}% claimed
                                    </span>
                                </div>

                                <div
                                    role="progressbar"
                                    aria-valuenow={bookedPercent}
                                    aria-valuemin={0}
                                    aria-valuemax={100}
                                    aria-label="Harvest allocation progress"
                                    className="h-2 overflow-hidden rounded-full bg-stone-100"
                                >
                                    <div
                                        className={`h-full rounded-full transition-all duration-700 ${isSoldOut
                                            ? "bg-stone-500"
                                            : bookedPercent >= 80
                                                ? "bg-amber-500"
                                                : "bg-emerald-700"
                                            }`}
                                        style={{ width: `${bookedPercent}%` }}
                                    />
                                </div>

                                <div className="mt-2 flex items-center justify-between gap-2 text-xs tabular-nums">
                                    <span className="text-stone-500">
                                        {bookedKg} kg booked
                                    </span>
                                    <span
                                        className={`font-semibold ${isSoldOut ? "text-rose-600" : "text-emerald-800"
                                            }`}
                                    >
                                        {batch.availableKg} kg left
                                    </span>
                                </div>
                            </div>

                            {/* Pricing & Order Table */}
                            <div className="mt-5 overflow-hidden rounded-xl border border-stone-200/80">
                                <table className="w-full text-left text-sm">
                                    <tbody className="divide-y divide-stone-100">
                                        <tr className="bg-stone-50/50">
                                            <th className="px-4 py-3 font-medium text-stone-500">
                                                Price per kg
                                            </th>
                                            <td className="px-4 py-3 text-right font-bold text-stone-900">
                                                ৳ {batch.pricePerKg}
                                            </td>
                                        </tr>
                                        <tr>
                                            <th className="px-4 py-3 font-medium text-stone-500">
                                                Minimum order
                                            </th>
                                            <td className="px-4 py-3 text-right font-bold text-stone-900">
                                                {batch.minOrderKg} kg
                                            </td>
                                        </tr>
                                        <tr className="bg-stone-50/50">
                                            <th className="px-4 py-3 font-medium text-stone-500">
                                                <span className="inline-flex items-center gap-1.5">
                                                    <Truck className="size-3.5 text-emerald-700" aria-hidden="true" />
                                                    Delivery charge
                                                </span>
                                            </th>
                                            <td className="px-4 py-3 text-right font-bold text-stone-900">
                                                ৳ {batch.deliveryCharge}
                                            </td>
                                        </tr>
                                        <tr>
                                            <th className="px-4 py-3 font-medium text-stone-500">
                                                Booked / Total
                                            </th>
                                            <td className="px-4 py-3 text-right font-bold tabular-nums text-stone-900">
                                                {bookedKg} / {batch.totalKg} kg
                                            </td>
                                        </tr>
                                        <tr className="bg-stone-50/50">
                                            <th className="px-4 py-3 font-medium text-stone-500">
                                                Available stock
                                            </th>
                                            <td
                                                className={`px-4 py-3 text-right font-bold tabular-nums ${isSoldOut ? "text-rose-600" : "text-emerald-800"
                                                    }`}
                                            >
                                                {batch.availableKg} kg
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>

                            {!session ? (
                                <Link
                                    href="/sign-in"
                                    className="mt-5 inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-emerald-700 px-4 text-sm font-bold text-white shadow-sm transition-all hover:bg-emerald-800 active:scale-[0.99]"
                                >
                                    <ShoppingBag className="size-4" aria-hidden="true" />
                                    Sign in to Pre-order
                                </Link>
                            ) : (
                                <button
                                    type="button"
                                    disabled={isSoldOut || nonBuyer}
                                    className="mt-5 inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-emerald-700 px-4 text-sm font-bold text-white shadow-sm transition-all hover:bg-emerald-800 active:scale-[0.99] disabled:cursor-not-allowed disabled:bg-stone-300 disabled:text-stone-500"
                                >
                                    <ShoppingBag className="size-4" aria-hidden="true" />
                                    {isSoldOut ? "Sold Out" : "Pre-order Now"}
                                </button>
                            )}

                            {session && nonBuyer && (
                                <p className="mt-2 text-center text-xs font-medium text-amber-700">
                                    Only buyers can place orders. You are logged in as an {session?.user?.userRole}.
                                </p>
                            )}

                        </div>

                        {/* Operator Summary Table */}
                        <div className="overflow-hidden rounded-2xl border border-emerald-200/80 bg-white shadow-sm shadow-emerald-900/5">
                            <div className="flex items-center gap-2.5 border-b border-stone-100 px-5 py-4 sm:px-6">
                                <span className="grid size-8 place-items-center rounded-lg bg-emerald-100 text-emerald-700">
                                    <Store className="size-4" aria-hidden="true" />
                                </span>
                                <div>
                                    <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-emerald-700">
                                        Grown By
                                    </p>
                                    <h2 className="text-sm font-bold text-stone-900">
                                        Farmer Summary
                                    </h2>
                                </div>
                            </div>
                            <div className="overflow-x-auto">
                                <table className="w-full text-left text-sm">
                                    <tbody className="divide-y divide-stone-100">
                                        <tr className="hover:bg-stone-50/60">
                                            <th className="w-2/5 px-5 py-3.5 font-medium text-stone-500 sm:px-6">
                                                <span className="inline-flex items-center gap-2">
                                                    <Store className="size-4 text-emerald-700" aria-hidden="true" />
                                                    Farm Name
                                                </span>
                                            </th>
                                            <td className="px-5 py-3.5 font-semibold text-stone-900 sm:px-6">
                                                {batch.farmName}
                                            </td>
                                        </tr>
                                        <tr className="hover:bg-stone-50/60">
                                            <th className="px-5 py-3.5 font-medium text-stone-500 sm:px-6">
                                                <span className="inline-flex items-center gap-2">
                                                    <User className="size-4 text-emerald-700" aria-hidden="true" />
                                                    Farmer Name
                                                </span>
                                            </th>
                                            <td className="px-5 py-3.5 font-semibold text-stone-900 sm:px-6">
                                                {batch.operatorName}
                                            </td>
                                        </tr>
                                        <tr className="hover:bg-stone-50/60">
                                            <th className="px-5 py-3.5 font-medium text-stone-500 sm:px-6">
                                                <span className="inline-flex items-center gap-2">
                                                    <Mail className="size-4 text-emerald-700" aria-hidden="true" />
                                                    Email
                                                </span>
                                            </th>
                                            <td className="px-5 py-3.5 font-semibold text-stone-900 break-all sm:px-6">
                                                {batch.operatorEmail}
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default BatchDetailsPage;

