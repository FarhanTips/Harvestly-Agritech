import {
    Package,
    PackageOpen,
    RotateCcw,
    Scale,
    Sprout,
    Wallet,
} from "lucide-react";
import { getOperatorOverview } from "@/lib/api/overviews";
import { OperatorOverviewType } from "@/lib/types/overviewType";
import { formatCurrency, Panel, StatCard } from "../_components/dashboard-overview";

const OperatorPage = async () => {
    const overview: OperatorOverviewType = await getOperatorOverview();
    const { totalBatches, openBatches, totalKgSold, totalRevenue, refundPending } = overview;

    const closedBatches = Math.max(totalBatches - openBatches, 0);
    const openPercent = totalBatches > 0 ? Math.round((openBatches / totalBatches) * 100) : 0;
    const closedPercent = totalBatches > 0 ? Math.round((closedBatches / totalBatches) * 100) : 0;

    const openDeg = totalBatches > 0 ? (openBatches / totalBatches) * 360 : 0;
    const donutBackground =
        totalBatches > 0
            ? `conic-gradient(#10b981 0deg ${openDeg}deg, #99f6e4 ${openDeg}deg 360deg)`
            : "#e7e5e4";

    const batchStatus = [
        { label: "Open", count: openBatches, percent: openPercent, color: "bg-emerald-500" },
        { label: "Closed", count: closedBatches, percent: closedPercent, color: "bg-teal-300" },
    ];

    const revenueBars = [
        {
            label: "Total revenue",
            value: totalRevenue,
            display: formatCurrency(totalRevenue),
            color: "bg-emerald-500",
        },
        {
            label: "Refund pending",
            value: refundPending,
            display: formatCurrency(refundPending),
            color: "bg-amber-400",
        },
    ];
    const maxRevenue = Math.max(totalRevenue, refundPending, 1);

    return (
        <section className="mx-auto w-full max-w-6xl px-3 py-5 sm:px-6 sm:py-8 lg:px-8 lg:py-10">
            {/* Eyebrow */}
            <div className="mb-3">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-[11px] font-bold tracking-[0.12em] text-emerald-700 uppercase">
                    <Sprout className="size-3.5" aria-hidden="true" />
                    Operator Dashboard
                </span>
            </div>

            {/* Header */}
            <div className="pb-6 sm:pb-8">
                <h1 className="text-xl font-extrabold tracking-tight text-stone-900 sm:text-2xl">
                    Overview
                </h1>
                <p className="text-xs text-stone-500 sm:text-sm">
                    A quick snapshot of your batches, sales, and refunds.
                </p>
            </div>

            {/* Stat cards */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-6">
                <div className="lg:col-span-2">
                    <StatCard
                        icon={Package}
                        label="Total Batches"
                        value={totalBatches}
                        hint="All batches created"
                        tone="emerald"
                    />
                </div>
                <div className="lg:col-span-2">
                    <StatCard
                        icon={PackageOpen}
                        label="Open Batches"
                        value={openBatches}
                        hint={`${openPercent}% of total batches`}
                        tone="orange"
                    />
                </div>
                <div className="lg:col-span-2">
                    <StatCard
                        icon={Scale}
                        label="Total Kg Sold"
                        value={`${Number(totalKgSold).toLocaleString()} kg`}
                        hint="Produce sold"
                        tone="sky"
                    />
                </div>
                <div className="lg:col-span-3">
                    <StatCard
                        icon={Wallet}
                        label="Total Revenue"
                        value={formatCurrency(totalRevenue)}
                        hint="From valid payments"
                        tone="violet"
                    />
                </div>
                <div className="sm:col-span-2 lg:col-span-3">
                    <StatCard
                        icon={RotateCcw}
                        label="Refund Pending"
                        value={formatCurrency(refundPending)}
                        hint="Awaiting refund amount"
                        tone="amber"
                    />
                </div>
            </div>

            {/* Charts */}
            <div className="mt-4 grid gap-4 lg:grid-cols-2">
                <Panel
                    title="Batch Status"
                    description="Open vs closed batches"
                >
                    <div className="flex flex-col items-center gap-6 py-2 sm:flex-row sm:justify-center sm:gap-10">
                        <div
                            role="img"
                            aria-label={`${openBatches} open and ${closedBatches} closed batches`}
                            className="relative size-36 shrink-0 rounded-full sm:size-40"
                            style={{ background: donutBackground }}
                        >
                            <div className="absolute inset-4 grid place-items-center rounded-full bg-white">
                                <div className="text-center">
                                    <p className="text-2xl font-extrabold tracking-tight text-slate-900">
                                        {totalBatches}
                                    </p>
                                    <p className="text-[10px] font-semibold tracking-wide text-stone-500 uppercase">
                                        Batches
                                    </p>
                                </div>
                            </div>
                        </div>

                        <ul className="w-full max-w-52 space-y-3 text-sm">
                            {batchStatus.map(({ label, count, percent, color }) => (
                                <li key={label} className="flex items-center justify-between gap-4">
                                    <span className="flex items-center gap-2 text-stone-600">
                                        <span
                                            className={`size-2.5 rounded-full ${color}`}
                                            aria-hidden="true"
                                        />
                                        {label}
                                    </span>
                                    <span className="flex items-baseline gap-2">
                                        <span className="font-bold text-slate-900">{count}</span>
                                        <span className="w-9 text-right text-[11px] text-stone-400">
                                            {percent}%
                                        </span>
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </Panel>

                <Panel
                    title="Revenue Overview"
                    description="Total revenue vs pending refunds"
                >
                    <div className="space-y-4 py-2">
                        {revenueBars.map(({ label, value, display, color }) => (
                            <div key={label}>
                                <div className="mb-1.5 flex items-center justify-between gap-3 text-xs">
                                    <span className="font-semibold text-stone-600">{label}</span>
                                    <span className="font-bold text-slate-900">{display}</span>
                                </div>
                                <div className="h-2.5 overflow-hidden rounded-full bg-stone-100">
                                    <div
                                        className={`h-full rounded-full ${color}`}
                                        style={{ width: `${(value / maxRevenue) * 100}%` }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </Panel>
            </div>
        </section>
    );
};

export default OperatorPage;
