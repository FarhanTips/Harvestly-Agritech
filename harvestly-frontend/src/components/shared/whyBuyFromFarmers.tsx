

import Link from "next/link";
import { ArrowRight, Handshake, Leaf, ShieldCheck, Truck } from "lucide-react";

const trustPoints = [
    {
        title: "Direct from Local Farms",
        description: "Buy straight from farmers in your region with no middlemen.",
        icon: Handshake,
    },
    {
        title: "Harvest-Fresh Quality",
        description: "Produce is reserved before harvest and delivered at its peak.",
        icon: Leaf,
    },
    {
        title: "Secure Payments",
        description: "Pay safely online with trusted, encrypted checkout.",
        icon: ShieldCheck,
    },
    {
        title: "Reliable Delivery",
        description: "Every order is tracked from the field to your doorstep.",
        icon: Truck,
    },
];

const stats = [
    { value: "100%", label: "Farm-direct" },
    { value: "24h", label: "Harvest to door" },
    { value: "0%", label: "Middleman markup" },
];

const WhyBuyFromFarmers = () => {
    return (
        <section className="mx-auto w-[92%] max-w-7xl pt-12 pb-16 lg:pt-20 lg:pb-24">
            <div className="relative overflow-hidden rounded-3xl border border-emerald-200/70 bg-linear-to-br from-emerald-600 via-emerald-700 to-teal-800 p-6 text-white shadow-xl shadow-emerald-900/15 sm:p-8 lg:p-12">
                {/* Decorative glow */}
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-20 -right-16 size-72 rounded-full bg-lime-300/20 blur-3xl"
                />
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-24 -left-16 size-64 rounded-full bg-emerald-400/20 blur-3xl"
                />

                <div className="relative grid gap-8 lg:grid-cols-[1.05fr_1.5fr] lg:items-center lg:gap-12">
                    {/* Copy */}
                    <div>
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-bold tracking-[0.12em] uppercase">
                            <span className="size-1.5 rounded-full bg-lime-300" aria-hidden="true" />
                            Trusted by Local Growers
                        </span>

                        <h2 className="mt-4 text-2xl leading-tight font-extrabold tracking-tight sm:text-3xl lg:text-4xl">
                            Why Buy From Farmers
                        </h2>

                        <p className="mt-3 max-w-md text-xs leading-relaxed text-emerald-50/85 sm:text-sm">
                            Skip the middlemen and get fresher food for less, while
                            supporting the farmers who grow it.
                        </p>

                        <Link
                            href="/browseBatches"
                            className="mt-6 inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-white px-5 text-xs font-bold text-emerald-700 shadow-lg shadow-emerald-950/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-emerald-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:text-sm"
                        >
                            Browse Harvests
                            <ArrowRight className="size-4" aria-hidden="true" />
                        </Link>

                        {/* 3-item metrics strip */}
                        <dl className="mt-8 grid max-w-sm grid-cols-3 gap-4 border-t border-white/15 pt-5">
                            {stats.map((stat) => (
                                <div key={stat.label}>
                                    <dt className="text-lg font-extrabold tracking-tight text-white sm:text-xl">
                                        {stat.value}
                                    </dt>
                                    <dd className="mt-0.5 text-[11px] font-medium text-emerald-50/75 sm:text-xs">
                                        {stat.label}
                                    </dd>
                                </div>
                            ))}
                        </dl>
                    </div>

                    {/* Trust points */}
                    <ul className="grid gap-3 sm:grid-cols-2 sm:gap-4">
                        {trustPoints.map((point) => {
                            const Icon = point.icon;

                            return (
                                <li
                                    key={point.title}
                                    className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm sm:p-5"
                                >
                                    <span className="grid size-10 place-items-center rounded-xl bg-white/15 text-lime-200">
                                        <Icon className="size-5" aria-hidden="true" />
                                    </span>
                                    <h3 className="mt-3 text-sm font-bold sm:text-base">
                                        {point.title}
                                    </h3>
                                    <p className="mt-1.5 text-xs leading-relaxed text-emerald-50/80 sm:text-sm">
                                        {point.description}
                                    </p>
                                </li>
                            );
                        })}
                    </ul>
                </div>
            </div>
        </section>
    );
};

export default WhyBuyFromFarmers;

