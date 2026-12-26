

import Link from "next/link";
import { ArrowUpRight, CalendarDays, MapPin, } from "lucide-react";
import { BatchType } from "@/lib/types/batchType";

const BatchesCard = ({ batch }: { batch: BatchType }) => {
    const isSoldOut = batch.availableKg <= 0;

    const bookedKg = batch.totalKg - batch.availableKg;

    const bookedPercent = batch.totalKg > 0
        ? Math.min(100, Math.round((bookedKg / batch.totalKg) * 100))
        : 0;

    return (
        <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-stone-200/80 bg-white shadow-[0_3px_16px_rgba(28,25,23,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-emerald-200 hover:shadow-[0_16px_36px_rgba(6,78,59,0.11)]">

            {/* Image */}
            <div className="relative aspect-video w-full overflow-hidden bg-stone-100">
                <div
                    role="img"
                    aria-label={batch.title}
                    className="size-full bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                    style={{
                        backgroundImage: `url("${batch.image}")`,
                    }}
                />

                {/* Image overlay */}
                <div className="absolute inset-0 bg-linear-to-t from-black/35 via-transparent to-black/10" />

                {/* Crop badge */}
                <span className="absolute top-3 left-3 rounded-2xl border border-white/30 bg-white/90 px-2.5 py-1 text-[10px] font-bold tracking-wide shadow-sm backdrop-blur-md">
                    {batch.cropName}
                </span>

                {/* Availability */}
                <span
                    className={`absolute top-3 right-3 rounded-2xl border px-3 py-1 text-[10px] font-semibold uppercase tracking-widest shadow-sm backdrop-blur-md ${isSoldOut
                        ? "border-rose-200 bg-rose-50 text-rose-700"
                        : "border-emerald-200 bg-emerald-50 text-emerald-700"
                        }`}
                >
                    {isSoldOut ? "Sold Out" : "Available"}
                </span>
            </div>

            {/* Content */}
            <div className="flex flex-1 flex-col p-4">

                {/* Title */}
                <div>
                    <h2
                        className="line-clamp-1 text-[16px] font-bold tracking-tight text-stone-900 transition-colors group-hover:text-emerald-900"
                        title={batch.title}
                    >
                        {batch.title}
                    </h2>

                    <p className="mt-1 flex items-center gap-1.5 truncate text-xs text-stone-500">
                        <MapPin className="size-3.5 shrink-0 text-emerald-700" />
                        {batch.farmName}, {batch.district}
                    </p>

                    {/* Harvest Date */}
                    <p className="mt-2 flex items-center gap-1.5 text-[11px] font-medium text-stone-500">
                        <CalendarDays className="size-3.5 text-emerald-700" />
                        Harvest date: {batch.harvestDate}
                    </p>
                </div>

                {/* Booking progress */}
                <div className="mt-4">
                    <div className="mb-2 flex items-center justify-between">
                        <span className="text-[11px] font-semibold text-stone-600">
                            Harvest allocation
                        </span>
                        <span className="text-[11px] font-bold tabular-nums text-emerald-800">
                            {bookedPercent}% claimed
                        </span>
                    </div>

                    <div className="h-1.5 overflow-hidden rounded-full bg-stone-100">
                        <div
                            className={`h-full rounded-full transition-all duration-700 ${isSoldOut ? "bg-stone-500" : "bg-emerald-700"
                                }`}
                            style={{ width: `${bookedPercent}%` }}
                        />
                    </div>

                    <div className="mt-2 flex items-center justify-between text-[11px] tabular-nums">
                        <span className="text-stone-500">
                            {bookedKg} kg booked
                        </span>

                        <span
                            className={`font-semibold ${isSoldOut
                                ? "text-rose-600"
                                : "text-emerald-800"
                                }`}
                        >
                            {batch.availableKg} kg left
                        </span>
                    </div>
                </div>

                {/* Price & CTA */}
                <div className="mt-auto flex items-end justify-between gap-2 border-t border-stone-100 pt-4">
                    <div>
                        <p className="mb-1 text-[10px] font-medium uppercase tracking-wider text-stone-400">
                            Price per kg
                        </p>

                        <div className="flex items-baseline gap-0.5">
                            <span className="text-lg font-extrabold tracking-tight text-stone-950">
                                ৳ {batch.pricePerKg}
                            </span>
                            <span className="text-[11px] font-medium text-stone-400">
                                / kg
                            </span>
                        </div>
                    </div>

                    <Link
                        href={`/browseBatches/${batch._id}`}
                        className="group/btn inline-flex items-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-[11px] font-bold text-emerald-800 shadow-sm transition-all hover:border-emerald-300 hover:bg-emerald-100 active:scale-95"
                    >
                        View Details
                        <ArrowUpRight className="size-3.5 transition-transform group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" />
                    </Link>
                </div>
            </div>
        </article>
    );
};

export default BatchesCard;
