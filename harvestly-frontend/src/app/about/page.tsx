

import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
    title: "About | Harvestly",
    description:
        "Harvestly connects verified local farmers directly with buyers for fresh, traceable produce and fair pre-order pricing.",
};

const values = [
    {
        title: "Fairness at the source",
        description:
            "Farmers set a fair price for their harvest and get paid directly — no hidden cuts and no middlemen taking the margin.",
    },
    {
        title: "Traceability you can taste",
        description:
            "Every batch carries the story of where it grew and who grew it, so you always know exactly what is on your table.",
    },
    {
        title: "Freshness over everything",
        description:
            "Pre-orders tell farmers how much to harvest before they pick, so produce travels short and arrives at its peak.",
    },
    {
        title: "Community over competition",
        description:
            "We grow only as fast as the farmers and buyers we serve can grow with us.",
    },
];

const steps = [
    {
        title: "Farmers list their harvest",
        description:
            "Verified growers share their crops, quantity, harvest window, and fair asking price.",
    },
    {
        title: "Buyers reserve a share",
        description:
            "Shoppers browse live batches by district and pre-order before the crop leaves the field.",
    },
    {
        title: "Every batch is verified",
        description:
            "Each listing is reviewed and traced back to the farm, so quality is never a guess.",
    },
    {
        title: "Fresh to your doorstep",
        description:
            "Once harvested, orders are packed and delivered straight from soil to home.",
    },
];

const AboutPage = () => {
    return (
        <main className="flex-1 bg-white text-emerald-950">
            {/* Intro */}
            <section className="border-b border-emerald-100 bg-emerald-50/60">
                <div className="mx-auto w-[92%] max-w-5xl py-14 sm:py-20 lg:py-24">
                    <p className="text-[11px] font-bold tracking-[0.2em] text-emerald-700 uppercase sm:text-xs">
                        About Harvestly
                    </p>
                    <h1 className="mt-4 max-w-3xl text-3xl leading-tight font-extrabold tracking-tight text-emerald-950 sm:text-4xl lg:text-5xl">
                        From our soil to your home
                    </h1>
                    <p className="mt-5 max-w-2xl text-sm leading-relaxed text-emerald-900/80 sm:text-base">
                        Harvestly is a farmer-first marketplace where local
                        growers list their seasonal harvest and buyers
                        pre-order it fresh — no middlemen, no guesswork, just
                        traceable produce with a fair price at every step.
                    </p>
                </div>
            </section>

            <div className="mx-auto w-[92%] max-w-5xl">
                {/* Story */}
                <section className="grid gap-4 border-b border-emerald-100 py-10 sm:py-14 md:grid-cols-[200px_1fr] md:gap-12">
                    <h2 className="text-[11px] font-bold tracking-[0.18em] text-emerald-600 uppercase sm:text-xs">
                        Our story
                    </h2>
                    <div className="max-w-2xl space-y-4 text-sm leading-relaxed text-emerald-900/80 sm:text-base">
                        <p>
                            Harvestly started with a simple observation: the
                            freshest food travels the shortest distance, yet
                            the people who grow it often earn the least.
                            Middlemen took the margin, buyers lost the story,
                            and good harvests went to waste.
                        </p>
                        <p>
                            So we flipped the model. Growers list their harvest
                            first, buyers pre-order directly, and every batch is
                            verified and traced back to the farm it came from.
                            The result is fresher food for families and fairer
                            income for farmers.
                        </p>
                    </div>
                </section>

                {/* Values */}
                <section className="grid gap-4 border-b border-emerald-100 py-10 sm:py-14 md:grid-cols-[200px_1fr] md:gap-12">
                    <h2 className="text-[11px] font-bold tracking-[0.18em] text-emerald-600 uppercase sm:text-xs">
                        What we value
                    </h2>
                    <ul className="max-w-2xl divide-y divide-emerald-100 border-t border-emerald-100">
                        {values.map(({ title, description }) => (
                            <li key={title} className="py-5">
                                <h3 className="text-sm font-bold text-emerald-950 sm:text-base">
                                    {title}
                                </h3>
                                <p className="mt-1 text-sm leading-relaxed text-emerald-900/75">
                                    {description}
                                </p>
                            </li>
                        ))}
                    </ul>
                </section>

                {/* How it works */}
                <section className="grid gap-4 border-b border-emerald-100 py-10 sm:py-14 md:grid-cols-[200px_1fr] md:gap-12">
                    <h2 className="text-[11px] font-bold tracking-[0.18em] text-emerald-600 uppercase sm:text-xs">
                        How it works
                    </h2>
                    <ol className="max-w-2xl divide-y divide-emerald-100 border-t border-emerald-100">
                        {steps.map(({ title, description }, index) => (
                            <li key={title} className="flex gap-4 py-5">
                                <span className="w-6 shrink-0 text-sm font-bold text-emerald-600">
                                    0{index + 1}
                                </span>
                                <div>
                                    <h3 className="text-sm font-bold text-emerald-950 sm:text-base">
                                        {title}
                                    </h3>
                                    <p className="mt-1 text-sm leading-relaxed text-emerald-900/75">
                                        {description}
                                    </p>
                                </div>
                            </li>
                        ))}
                    </ol>
                </section>

                {/* Closing */}
                <section className="grid gap-4 py-10 sm:py-14 md:grid-cols-[200px_1fr] md:gap-12">
                    <h2 className="text-[11px] font-bold tracking-[0.18em] text-emerald-600 uppercase sm:text-xs">
                        Our promise
                    </h2>
                    <div className="max-w-2xl">
                        <p className="text-lg leading-snug font-bold tracking-tight text-emerald-950 sm:text-xl">
                            Every feature we build is measured against one
                            question: does this make the harvest fairer for
                            the people behind it?
                        </p>
                        <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-sm font-bold">
                            <Link
                                href="/browseBatches"
                                className="text-emerald-700 underline decoration-emerald-300 underline-offset-4 transition-colors hover:text-emerald-950"
                            >
                                Browse harvest batches
                            </Link>
                            <Link
                                href="/sign-up"
                                className="text-emerald-700 underline decoration-emerald-300 underline-offset-4 transition-colors hover:text-emerald-950"
                            >
                                Join as a farmer
                            </Link>
                        </div>
                    </div>
                </section>
            </div>

        </main>
    );
};

export default AboutPage;
