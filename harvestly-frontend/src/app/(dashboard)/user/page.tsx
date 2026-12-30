import {
    Activity,
    ClipboardList,
    RotateCcw,
    Scale,
    TriangleAlert,
    UserRound,
    Wallet,
} from "lucide-react";
import { getBuyerOverview } from "@/lib/api/overviews";
import { BuyerOverviewType } from "@/lib/types/overviewType";
import { formatCurrency, Panel, StatCard } from "../_components/dashboard-overview";

const UserPage = async () => {
    const overview: BuyerOverviewType = await getBuyerOverview();
    const {
        totalOrders,
        activeOrders,
        totalKgPurchased,
        totalSpent,
        refundPending,
        failedOrders,
    } = overview;

    const otherOrders = Math.max(totalOrders - activeOrders - failedOrders, 0);
    const percent = (value: number) =>
        totalOrders > 0 ? Math.round((value / totalOrders) * 100) : 0;

    const activePercent = percent(activeOrders);
    const failedPercent = percent(failedOrders);
    const otherPercent = percent(otherOrders);

    const activeDeg = totalOrders > 0 ? (activeOrders / totalOrders) * 360 : 0;
    const failedDeg = totalOrders > 0 ? (failedOrders / totalOrders) * 360 : 0;
    const donutBackground =
        totalOrders > 0
            ? `conic-gradient(#10b981 0deg ${activeDeg}deg, #f43f5e ${activeDeg}deg ${activeDeg + failedDeg}deg, #99f6e4 ${activeDeg + failedDeg}deg 360deg)`
            : "#e7e5e4";

    const orderStatus = [
        { label: "Active", count: activeOrders, percent: activePercent, color: "bg-emerald-500" },
        { label: "Failed", count: failedOrders, percent: failedPercent, color: "bg-rose-500" },
        { label: "Other", count: otherOrders, percent: otherPercent, color: "bg-teal-300" },
    ];

    const spendBars = [
        {
            label: "Total spent",
            value: totalSpent,
            display: formatCurrency(totalSpent),
            color: "bg-emerald-500",
        },
        {
            label: "Refund pending",
            value: refundPending,
            display: formatCurrency(refundPending),
            color: "bg-amber-400",
        },
    ];
    const maxSpend = Math.max(totalSpent, refundPending, 1);

    return (
        <section className="mx-auto w-full max-w-6xl px-3 py-5 sm:px-6 sm:py-8 lg:px-8 lg:py-10">
            {/* Eyebrow */}
            <div className="mb-3">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-200 bg-sky-50 px-3 py-1 text-[11px] font-bold tracking-[0.12em] text-sky-700 uppercase">
                    <UserRound className="size-3.5" aria-hidden="true" />
                    Buyer Dashboard
                </span>
            </div>

            {/* Header */}
            <div className="pb-6 sm:pb-8">
                <h1 className="text-xl font-extrabold tracking-tight text-stone-900 sm:text-2xl">
                    Overview
                </h1>
                <p className="text-xs text-stone-500 sm:text-sm">
                    A quick snapshot of your orders, spending, and refunds
                </p>
            </div>

            {/* Stat cards */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
                <StatCard
                    icon={ClipboardList}
                    label="Total Orders"
                    value={totalOrders}
                    hint="All time orders"
                    tone="emerald"
                />
                <StatCard
                    icon={Activity}
                    label="Active Orders"
                    value={activeOrders}
                    hint={`${activePercent}% of total orders`}
                    tone="orange"
                />
                <StatCard
                    icon={Scale}
                    label="Total Kg Purchased"
                    value={`${Number(totalKgPurchased).toLocaleString()} kg`}
                    hint="Fresh produce collected"
                    tone="sky"
                />
                <StatCard
                    icon={Wallet}
                    label="Total Spent"
                    value={formatCurrency(totalSpent)}
                    hint="Lifetime spend"
                    tone="violet"
                />
                <StatCard
                    icon={RotateCcw}
                    label="Refund Pending"
                    value={formatCurrency(refundPending)}
                    hint="Awaiting refund amount"
                    tone="amber"
                />
                <StatCard
                    icon={TriangleAlert}
                    label="Failed Orders"
                    value={failedOrders}
                    hint="Unsuccessful orders"
                    tone="rose"
                />
            </div>

            {/* Charts */}
            <div className="mt-4 grid gap-4 lg:grid-cols-2">
                <Panel
                    title="Order Status"
                    description="Active, failed, and other orders"
                >
                    <div className="flex flex-col items-center gap-6 py-2 sm:flex-row sm:justify-center sm:gap-10">
                        <div
                            role="img"
                            aria-label={`${activeOrders} active, ${failedOrders} failed, ${otherOrders} other orders`}
                            className="relative size-36 shrink-0 rounded-full sm:size-40"
                            style={{ background: donutBackground }}
                        >
                            <div className="absolute inset-4 grid place-items-center rounded-full bg-white">
                                <div className="text-center">
                                    <p className="text-2xl font-extrabold tracking-tight text-slate-900">
                                        {totalOrders}
                                    </p>
                                    <p className="text-[10px] font-semibold tracking-wide text-stone-500 uppercase">
                                        Orders
                                    </p>
                                </div>
                            </div>
                        </div>

                        <ul className="w-full max-w-52 space-y-3 text-sm">
                            {orderStatus.map(({ label, count, percent: value, color }) => (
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
                                            {value}%
                                        </span>
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </Panel>

                <Panel
                    title="Spending Overview"
                    description="Total spent vs pending refunds"
                >
                    <div className="space-y-4 py-2">
                        {spendBars.map(({ label, value, display, color }) => (
                            <div key={label}>
                                <div className="mb-1.5 flex items-center justify-between gap-3 text-xs">
                                    <span className="font-semibold text-stone-600">{label}</span>
                                    <span className="font-bold text-slate-900">{display}</span>
                                </div>
                                <div className="h-2.5 overflow-hidden rounded-full bg-stone-100">
                                    <div
                                        className={`h-full rounded-full ${color}`}
                                        style={{ width: `${(value / maxSpend) * 100}%` }}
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

export default UserPage;
