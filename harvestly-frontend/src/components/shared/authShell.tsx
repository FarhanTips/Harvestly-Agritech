import Image from "next/image";
import Link from "next/link";
import { Check } from "lucide-react";
import logo from "@/assets/logo.png";

const highlights = [
    "Verified farmer cooperatives and agro-operators",
    "Direct pre-orders with secure SSLCommerz checkout",
    "Traceable produce straight from the source",
];

const AuthShell = ({ children }: { children: React.ReactNode }) => {
    return (
        <main className="flex min-h-[calc(100vh-4rem)] flex-1 items-center bg-emerald-50 py-6 sm:py-10">
            <div className="mx-auto grid w-[92%] max-w-5xl overflow-hidden rounded-3xl border border-emerald-200 bg-white shadow-xl lg:grid-cols-2">
                {/* Left: brand & value prop */}
                <section className="flex flex-col justify-between bg-emerald-700 p-6 text-white sm:p-8 lg:p-12">
                    <div>
                        <Link
                            href="/"
                            className="items-center gap-3 transition-opacity hover:opacity-90 hidden md:inline-flex"
                        >
                            <Image
                                src={logo}
                                alt="Harvestly logo"
                                className="size-9 rounded-full bg-white object-contain ring-2 ring-white sm:size-12"
                            />
                            <span className="flex flex-col">
                                <span className="text-[16px] leading-none font-extrabold tracking-[0.12em] sm:text-[19px]">
                                    Harvestly
                                </span>
                                <span className="mt-2 hidden text-[9px] font-semibold tracking-[0.12em] uppercase sm:block">
                                    From Our Soil to Your Home
                                </span>
                            </span>
                        </Link>

                        <h1 className="mt-2 md:mt-8 text-2xl leading-tight font-extrabold tracking-tight sm:mt-10 sm:text-3xl lg:text-4xl">
                            Fresh Harvests, Straight from the Farm
                        </h1>

                        <p className="mt-4 max-w-md text-xs md:text-sm leading-relaxed text-emerald-100">
                            Skip the middlemen. Harvestly connects verified
                            local farmer groups directly with city buyers for
                            traceable, fairly priced mangoes, rice, honey, and
                            more.
                        </p>

                        <ul className="mt-8 hidden space-y-3.5 sm:block">
                            {highlights.map((item) => (
                                <li
                                    key={item}
                                    className="flex items-center gap-3 text-sm font-medium text-white"
                                >
                                    <span className="grid size-5 shrink-0 place-items-center rounded-full bg-emerald-500 text-white">
                                        <Check
                                            className="size-3.5 stroke-[2.5]"
                                            aria-hidden="true"
                                        />
                                    </span>
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>

                    <p className="mt-10 hidden text-xs text-emerald-200 lg:block">
                        Empowering Bangladeshi farmers with upfront demand and
                        fair pricing.
                    </p>
                </section>

                {/* Right: form */}
                <section className="flex flex-col justify-center bg-white p-6 sm:p-8 lg:p-12">
                    {children}
                </section>
            </div>
        </main>
    );
};

export default AuthShell;