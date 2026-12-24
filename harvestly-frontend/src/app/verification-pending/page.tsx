

import Link from "next/link";
import {ArrowLeft,BadgeCheck,Clock3,Hourglass,Leaf,RefreshCw,ShieldCheck,Sprout} from "lucide-react";

const steps = [
    {
        title: "Account created",
        description: "Your operator profile has been submitted.",
        icon: BadgeCheck,
        cardClass: "border-emerald-100 bg-emerald-50/60",
        iconClass: "bg-emerald-600 text-white shadow-sm shadow-emerald-600/25",
        titleClass: "text-slate-900",
        descriptionClass: "text-stone-500",
    },
    {
        title: "Admin review",
        description: "Our team is reviewing your details.",
        icon: Clock3,
        cardClass: "border-amber-200 bg-amber-50/70 ring-1 ring-amber-100",
        iconClass: "bg-amber-500 text-white shadow-sm shadow-amber-500/30",
        titleClass: "text-amber-800",
        descriptionClass: "text-amber-700/80",
    },
    {
        title: "Add batches",
        description: "Unlocked as soon as you are verified.",
        icon: Sprout,
        cardClass: "border-stone-200 bg-stone-50/70",
        iconClass: "bg-white text-stone-400 ring-1 ring-stone-200",
        titleClass: "text-slate-500",
        descriptionClass: "text-stone-400",
    },
];

const OperatorVerificationPendingPage = () => {
    return (
        <main className="relative isolate flex min-h-[calc(100vh-4rem)] flex-1 items-center justify-center overflow-hidden bg-emerald-50/40 bg-[radial-gradient(ellipse_at_top_right,rgba(16,185,129,0.12),transparent_50%),radial-gradient(ellipse_at_bottom_left,rgba(245,158,11,0.10),transparent_45%)] px-4 py-10 sm:min-h-[calc(100vh-4.5rem)] sm:px-6 sm:py-14 lg:py-16">
            {/* Decorative background */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 -right-20 -z-10 size-72 rounded-full bg-emerald-200/45 blur-3xl sm:size-96"
            />
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-28 -left-24 -z-10 size-72 rounded-full bg-amber-200/40 blur-3xl sm:size-96"
            />
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(rgba(120,113,108,0.10)_1px,transparent_1px)] bg-size-[22px_22px] mask-[radial-gradient(ellipse_at_center,black,transparent_75%)]"
            />

            <section className="w-full max-w-xl sm:max-w-2xl">
                <div className="relative overflow-hidden rounded-3xl border border-emerald-100 bg-white/95 p-5 shadow-[0_24px_60px_-28px_rgba(5,150,105,0.4)] backdrop-blur-sm sm:p-8 lg:p-10">
                    {/* Top accent bar */}
                    <div
                        aria-hidden="true"
                        className="absolute inset-x-0 top-0 h-1.5 bg-linear-to-r from-emerald-600 via-emerald-400 to-amber-400"
                    />

                    <div className="flex flex-col items-center text-center">
                        {/* Icon */}
                        <div className="relative">
                            <div
                                aria-hidden="true"
                                className="absolute -inset-3 -z-10 rounded-[2rem] bg-emerald-400/20 blur-xl"
                            />
                            <div className="relative grid size-18 place-items-center rounded-3xl bg-linear-to-br from-emerald-500 to-emerald-700 text-white shadow-lg shadow-emerald-600/25 sm:size-22">
                                <Hourglass
                                    className="size-8 sm:size-10"
                                    aria-hidden="true"
                                />
                                <span className="absolute -right-2 -bottom-2 grid size-8 place-items-center rounded-xl bg-white text-amber-500 shadow-md ring-1 ring-amber-100">
                                    <ShieldCheck
                                        className="size-4"
                                        aria-hidden="true"
                                    />
                                </span>
                            </div>
                        </div>

                        {/* Status badge */}
                        <span className="mt-6 inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-[10px] font-bold tracking-[0.14em] text-amber-700 uppercase sm:mt-7 sm:px-3.5 sm:py-1.5 sm:text-[11px]">
                            <span
                                className="relative flex size-2"
                                aria-hidden="true"
                            >
                                <span className="absolute inline-flex size-full animate-ping rounded-full bg-amber-400 opacity-75 motion-reduce:animate-none" />
                                <span className="relative inline-flex size-2 rounded-full bg-amber-500" />
                            </span>
                            Pending admin verification
                        </span>

                        <h1 className="mt-4 max-w-lg text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl">
                            Your account is under review
                        </h1>

                        <p className="mt-3 max-w-lg text-xs leading-relaxed text-stone-600 sm:text-sm lg:text-[15px]">
                            Your account is waiting for admin verification. You
                            can create batches after you are verified.
                        </p>

                        {/* Blocked notice */}
                        <div className="mt-6 flex w-full items-start gap-3 rounded-2xl border border-amber-200/80 bg-amber-50/70 p-3.5 text-left sm:mt-7 sm:p-4">
                            <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-white text-amber-600 shadow-sm ring-1 ring-amber-100 sm:size-10">
                                <ShieldCheck
                                    className="size-4.5 sm:size-5"
                                    aria-hidden="true"
                                />
                            </span>
                            <div className="min-w-0">
                                <p className="text-xs font-bold text-slate-900 sm:text-sm">
                                    Batch creation is temporarily locked
                                </p>
                                <p className="mt-0.5 text-[11px] leading-relaxed text-stone-600 sm:text-xs">
                                    The Add Batch page will unlock
                                    automatically once an admin approves your
                                    operator account. You will be notified at
                                    your registered email address.
                                </p>
                            </div>
                        </div>

                        {/* Progress steps */}
                        <ol className="mt-5 grid w-full gap-2.5 sm:grid-cols-3 sm:gap-3">
                            {steps.map(
                                ({
                                    title,
                                    description,
                                    icon: Icon,
                                    cardClass,
                                    iconClass,
                                    titleClass,
                                    descriptionClass,
                                }) => (
                                    <li
                                        key={title}
                                        className={`flex items-start gap-3 rounded-2xl border p-3 text-left sm:flex-col sm:items-center sm:p-3.5 sm:text-center ${cardClass}`}
                                    >
                                        <span
                                            className={`grid size-8 shrink-0 place-items-center rounded-xl sm:size-9 ${iconClass}`}
                                        >
                                            <Icon
                                                className="size-4"
                                                aria-hidden="true"
                                            />
                                        </span>
                                        <div className="min-w-0">
                                            <p
                                                className={`text-[11px] font-bold sm:text-xs ${titleClass}`}
                                            >
                                                {title}
                                            </p>
                                            <p
                                                className={`mt-0.5 text-[10px] leading-relaxed sm:text-[11px] ${descriptionClass}`}
                                            >
                                                {description}
                                            </p>
                                        </div>
                                    </li>
                                )
                            )}
                        </ol>

                        {/* Actions */}
                        <div className="mt-7 flex w-full flex-col gap-2.5 sm:mt-8 sm:flex-row sm:justify-center">
                            <Link
                                href="/operator"
                                className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-linear-to-r from-emerald-600 to-emerald-500 px-5 text-xs font-bold text-white shadow-lg shadow-emerald-600/25 transition-all duration-200 hover:-translate-y-0.5 hover:from-emerald-500 hover:to-emerald-400 hover:shadow-emerald-500/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 active:translate-y-0 sm:h-12 sm:w-auto sm:px-6 sm:text-sm"
                            >
                                <RefreshCw
                                    className="size-4 shrink-0"
                                    aria-hidden="true"
                                />
                                Check verification status
                            </Link>

                            <Link
                                href="/browseBatches"
                                className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-emerald-200 bg-white px-5 text-xs font-bold text-emerald-700 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-300 hover:bg-emerald-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 active:translate-y-0 sm:h-12 sm:w-auto sm:px-6 sm:text-sm"
                            >
                                <Leaf
                                    className="size-4 shrink-0"
                                    aria-hidden="true"
                                />
                                Browse Harvest Batches
                            </Link>
                        </div>

                        {/* Back link */}
                        <Link
                            href="/"
                            className="mt-5 inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-[11px] font-semibold text-stone-500 transition-colors hover:text-emerald-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 sm:text-xs"
                        >
                            <ArrowLeft
                                className="size-3.5"
                                aria-hidden="true"
                            />
                            Back to homepage
                        </Link>
                    </div>
                </div>

                <p className="mt-6 text-center text-[11px] text-stone-500 sm:text-xs">
                    &copy; {new Date().getFullYear()} Harvestly. All rights
                    reserved.
                </p>
            </section>
        </main>
    );
};

export default OperatorVerificationPendingPage;


