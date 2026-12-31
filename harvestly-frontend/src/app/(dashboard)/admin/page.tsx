import {
    Package,
    ShieldAlert,
    ShieldCheck,
    Tractor,
    Users,
    Wallet,
} from "lucide-react";
import { getAdminOverview } from "@/lib/api/overviews";
import { AdminOverviewType } from "@/lib/types/overviewType";
import { formatCurrency, Panel, StatCard } from "../_components/dashboard-overview";

const AdminPage = async () => {
    const overview: AdminOverviewType = await getAdminOverview();
    const { totalBuyers, totalOperators, pendingVerification, totalBatches, totalRevenue } =
        overview;

    const totalUsers = totalBuyers + totalOperators;
    const verifiedOperators = Math.max(totalOperators - pendingVerification, 0);
    const percent = (value: number, total: number) =>
        total > 0 ? Math.round((value / total) * 100) : 0;

    const buyersPercent = percent(totalBuyers, totalUsers);
    const operatorsPercent = percent(totalOperators, totalUsers);
    const pendingPercent = percent(pendingVerification, totalOperators);

    const buyersDeg = totalUsers > 0 ? (totalBuyers / totalUsers) * 360 : 0;
    const donutBackground =
        totalUsers > 0
            ? `conic-gradient(#10b981 0deg ${buyersDeg}deg, #99f6e4 ${buyersDeg}deg 360deg)`
            : "#e7e5e4";

    const userDistribution = [
        { label: "Buyers", count: totalBuyers, percent: buyersPercent, color: "bg-emerald-500" },
        { label: "Operators", count: totalOperators, percent: operatorsPercent, color: "bg-teal-300" },
    ];

    const verificationBars = [
        { label: "Verified operators", value: verifiedOperators, color: "bg-emerald-500" },
        { label: "Pending verification", value: pendingVerification, color: "bg-amber-400" },
    ];
    const maxOperators = Math.max(totalOperators, 1);

    return (
        <section className="mx-auto w-full max-w-6xl px-3 py-5 sm:px-6 sm:py-8 lg:px-8 lg:py-10">
            {/* Eyebrow */}
            <div className="mb-3">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-[11px] font-bold tracking-[0.12em] text-emerald-700 uppercase">
                    <ShieldCheck className="size-3.5" aria-hidden="true" />
                    Admin Dashboard
                </span>
            </div>

            {/* Header */}
            <div className="pb-6 sm:pb-8">
                <h1 className="text-xl font-extrabold tracking-tight text-stone-900 sm:text-2xl">
                    Overview
                </h1>
                <p className="text-xs text-stone-500 sm:text-sm">
                    A quick snapshot of users, verification, batches, and revenue.
                </p>
            </div>

            {/* Stat cards */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-6">
                <div className="lg:col-span-2">
                    <StatCard
                        icon={Users}
                        label="Total Buyers"
                        value={totalBuyers}
                        hint="Registered buyers"
                        tone="emerald"
                    />
                </div>
                <div className="lg:col-span-2">
                    <StatCard
                        icon={Tractor}
                        label="Total Operators"
                        value={totalOperators}
                        hint="Registered operators"
                        tone="orange"
                    />
                </div>
                <div className="lg:col-span-2">
                    <StatCard
                        icon={ShieldAlert}
                        label="Pending Verification"
                        value={pendingVerification}
                        hint={`${pendingPercent}% of operators`}
                        tone="amber"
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
                        icon={Package}
                        label="Total Batches"
                        value={totalBatches}
                        hint="Listed on the platform"
                        tone="sky"
                    />
                </div>
            </div>

            {/* Charts */}
            <div className="mt-4 grid gap-4 lg:grid-cols-2">
                <Panel
                    title="User Distribution"
                    description="Buyers vs operators on the platform"
                >
                    <div className="flex flex-col items-center gap-6 py-2 sm:flex-row sm:justify-center sm:gap-10">
                        <div
                            role="img"
                            aria-label={`${totalBuyers} buyers and ${totalOperators} operators`}
                            className="relative size-36 shrink-0 rounded-full sm:size-40"
                            style={{ background: donutBackground }}
                        >
                            <div className="absolute inset-4 grid place-items-center rounded-full bg-white">
                                <div className="text-center">
                                    <p className="text-2xl font-extrabold tracking-tight text-slate-900">
                                        {totalUsers}
                                    </p>
                                    <p className="text-[10px] font-semibold tracking-wide text-stone-500 uppercase">
                                        Users
                                    </p>
                                </div>
                            </div>
                        </div>

                        <ul className="w-full max-w-52 space-y-3 text-sm">
                            {userDistribution.map(({ label, count, percent: value, color }) => (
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
                    title="Operator Verification"
                    description="Verified vs pending operators"
                >
                    <div className="space-y-4 py-2">
                        {verificationBars.map(({ label, value, color }) => (
                            <div key={label}>
                                <div className="mb-1.5 flex items-center justify-between gap-3 text-xs">
                                    <span className="font-semibold text-stone-600">{label}</span>
                                    <span className="font-bold text-slate-900">{value}</span>
                                </div>
                                <div className="h-2.5 overflow-hidden rounded-full bg-stone-100">
                                    <div
                                        className={`h-full rounded-full ${color}`}
                                        style={{ width: `${(value / maxOperators) * 100}%` }}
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

export default AdminPage;
