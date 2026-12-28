


import { CreditCard, Leaf, Scale, Truck } from "lucide-react";

const steps = [
    {
        title: "Choose a Harvest",
        description: "Browse fresh harvests from local farmers and pick your favorite.",
        icon: Leaf,
    },
    {
        title: "Pre-order in kg",
        description: "Reserve the exact quantity you want before harvest day.",
        icon: Scale,
    },
    {
        title: "Pay Securely",
        description: "Complete your payment safely online to confirm the order.",
        icon: CreditCard,
    },
    {
        title: "Get It Delivered After Harvest",
        description: "Fresh produce is packed and delivered straight to your door.",
        icon: Truck,
    },
];

const HowItWorks = () => {
    return (
        <section className="mx-auto w-[92%] max-w-7xl pt-12 pb-16 lg:pt-20 lg:pb-24">
            <div className="mx-auto max-w-2xl text-center">
                <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl md:text-4xl">
                    How Harvestly Works
                </h2>
                <p className="mt-3 text-xs text-slate-500 md:text-sm">
                    From farm to your doorstep in four simple steps
                </p>
            </div>

            <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {steps.map((step, index) => {
                    const Icon = step.icon;

                    return (
                        <li
                            key={step.title}
                            className="rounded-2xl border border-emerald-100 bg-white p-5 shadow-sm shadow-emerald-900/5"
                        >
                            <div className="flex items-center justify-between gap-3">
                                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-emerald-50 text-emerald-600">
                                    <Icon className="size-5" aria-hidden="true" />
                                </span>
                                <span className="text-xs font-bold tracking-widest text-emerald-600">
                                    0{index + 1}
                                </span>
                            </div>

                            <h3 className="mt-4 text-sm font-bold text-stone-900 sm:text-base">
                                {step.title}
                            </h3>
                            <p className="mt-1.5 text-xs leading-relaxed text-stone-500 sm:text-sm">
                                {step.description}
                            </p>
                        </li>
                    );
                })}
            </ol>
        </section>
    );
};

export default HowItWorks;
