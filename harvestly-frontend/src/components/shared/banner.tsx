import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BadgeCheck, Leaf, Sprout, Truck } from "lucide-react";
import harvestImage from "@/assets/harvest-hero.jpg";

const perks = [
    { icon: BadgeCheck, label: "Direct from local farms" },
    { icon: Leaf, label: "Fresh, seasonal produce" },
    { icon: Truck, label: "Simple pre-orders" },
];

const Banner = () => {
    return (
        <section className="relative mx-auto grid w-[92%] max-w-7xl items-center gap-12 pt-12 pb-16 lg:grid-cols-2 lg:pt-20 lg:pb-24">
            {/* Left: copy */}
            <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
                <span className="inline-flex animate-in items-center gap-2 rounded-full border border-emerald-200 bg-white/80 px-3.5 py-1.5 text-[10px] font-semibold tracking-wide text-emerald-700 shadow-sm backdrop-blur duration-700 fade-in slide-in-from-bottom-3 fill-mode-both sm:text-xs">
                    <span className="relative flex size-2" aria-hidden="true">
                        <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75 motion-reduce:animate-none" />
                        <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
                    </span>
                    Now taking pre-orders for this season
                </span>

                <h1 className="mt-6 max-w-2xl animate-in text-2xl leading-[1.12] font-extrabold tracking-tight text-slate-900 delay-100 duration-700 fade-in slide-in-from-bottom-4 fill-mode-both sm:text-3xl lg:text-4xl xl:text-5xl">
                    Pre-order This Season&apos;s Harvest,{" "}
                    <span className="text-emerald-600">
                        Straight From the Farmer
                    </span>
                </h1>

                <p className="mt-5 max-w-xl animate-in text-xs leading-relaxed text-slate-600 delay-200 duration-700 fade-in slide-in-from-bottom-4 fill-mode-both sm:text-base">
                    Reserve fresh produce before it leaves the field. Buy
                    directly from local farmers, or list your own harvest for
                    buyers across the country.
                </p>

                <div className="mt-8 flex w-full max-w-sm flex-col gap-3 animate-in fade-in slide-in-from-bottom-4 fill-mode-both delay-300 duration-700 sm:max-w-none sm:flex-row sm:justify-center lg:justify-start">
                    <Link
                        href="/browseBatches"
                        className="group inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-6 text-xs font-bold text-white shadow-lg shadow-emerald-600/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-emerald-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 sm:h-12 sm:text-sm"
                    >
                        Browse Harvests
                        <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
                    </Link>

                    <Link
                        href="/sign-up"
                        className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-emerald-200 bg-white px-6 text-xs font-bold text-emerald-700 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-300 hover:bg-emerald-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 sm:h-12 sm:text-sm"
                    >
                        <Sprout className="size-4" aria-hidden="true" />
                        Sell Your Harvest
                    </Link>
                </div>

                <ul className="mt-9 flex animate-in flex-wrap items-center justify-center gap-x-5 gap-y-2.5 delay-400 duration-700 fade-in slide-in-from-bottom-4 fill-mode-both sm:gap-x-7 lg:justify-start">
                    {perks.map(({ icon: Icon, label }) => (
                        <li
                            key={label}
                            className="flex items-center gap-2 text-xs font-medium text-slate-600 sm:text-sm"
                        >
                            <Icon
                                className="size-4 text-emerald-600"
                                aria-hidden="true"
                            />
                            {label}
                        </li>
                    ))}
                </ul>
            </div>

            {/* Right: visual */}
            <div className="relative isolate mx-auto w-full max-w-sm animate-in zoom-in-95 fade-in delay-200 duration-1000 fill-mode-both sm:max-w-md lg:max-w-lg">
                {/* Soft glow behind the image */}
                <div
                    aria-hidden="true"
                    className="absolute inset-0 -z-10 rounded-[3rem] bg-linear-to-tr from-emerald-500/25 via-green-400/20 to-lime-300/20 blur-2xl sm:-inset-6"
                />
                <div
                    aria-hidden="true"
                    className="absolute -inset-3 -z-10 hidden rotate-3 rounded-[2.5rem] border border-dashed border-emerald-300/80 sm:block"
                />

                <div className="group relative overflow-hidden rounded-[2rem] border-4 border-white bg-emerald-50 shadow-2xl shadow-emerald-900/20">
                    <div className="aspect-4/5 overflow-hidden">
                        <Image
                            src={harvestImage}
                            alt="Fresh seasonal vegetables and produce ready for harvest"
                            className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                        />
                    </div>

                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-linear-to-t from-emerald-950/45 to-transparent"
                    />
                </div>

                {/* Floating badge: top-left */}
                <div className="absolute top-5 left-3 flex animate-float items-center gap-3 rounded-2xl border border-white/70 bg-white/90 px-3.5 py-2.5 shadow-xl shadow-emerald-900/10 backdrop-blur-md motion-reduce:animate-none sm:-left-6 sm:px-4 sm:py-3">
                    <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-emerald-100 text-emerald-700">
                        <Leaf className="size-4" aria-hidden="true" />
                    </span>
                    <div className="text-left">
                        <p className="text-xs font-bold text-slate-900 sm:text-sm">
                            100% Farm Fresh
                        </p>
                        <p className="text-[10px] text-slate-500 sm:text-xs">
                            Picked at peak season
                        </p>
                    </div>
                </div>

                {/* Floating badge: bottom-right */}
                <div className="absolute right-3 bottom-5 flex animate-float-delayed items-center gap-3 rounded-2xl border border-white/70 bg-white/90 px-3.5 py-2.5 shadow-xl shadow-emerald-900/10 backdrop-blur-md motion-reduce:animate-none sm:-right-6 sm:px-4 sm:py-3">
                    <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-emerald-600 text-white">
                        <Truck className="size-4" aria-hidden="true" />
                    </span>
                    <div className="text-left">
                        <p className="text-xs font-bold text-slate-900 sm:text-sm">
                            Farm to Doorstep
                        </p>
                        <p className="text-[10px] text-slate-500 sm:text-xs">
                            No middlemen, ever
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Banner;
