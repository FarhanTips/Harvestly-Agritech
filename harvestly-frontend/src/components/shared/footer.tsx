import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Leaf, Mail, MapPin, Phone } from "lucide-react";
import logo from "@/assets/logo.png";

const exploreLinks = [
    { label: "Home", href: "/" },
    { label: "Harvest Batches", href: "/browseBatches" },
    { label: "About", href: "/about" },
];

const accountLinks = [
    { label: "Sign In", href: "/sign-in" },
    { label: "Create Account", href: "/sign-up" },
    { label: "My Profile", href: "/profile" },
];

const contactEmail = "farhanakbor02@gmail.com";
const contactPhoneDisplay = "+880 1727-882930";
const contactPhoneHref = "tel:+8801727882930";

const Footer = () => {
    return (
        <footer className="bg-linear-to-br from-emerald-950 via-emerald-900 to-teal-950 text-emerald-50">
            <div className="h-1 bg-linear-to-r from-emerald-500 via-lime-400 to-teal-400" />

            <div className="mx-auto w-[92%] max-w-7xl py-10 lg:pb-6 lg:pt-22">
                <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
                    {/* Brand */}
                    <div>
                        <Link href="/" className="inline-flex items-center gap-2.5">
                            <Image
                                src={logo}
                                alt="Harvestly logo"
                                className="size-9 shrink-0 rounded-full object-cover ring-2 ring-emerald-400/30"
                            />
                            <div className="flex flex-col">
                                <span className="text-base leading-none font-extrabold tracking-[0.12em] text-white">
                                    Har<span className="text-lime-300">vestly</span>
                                </span>
                                <span className="mt-1 text-[10px] font-semibold tracking-widest text-emerald-100/70 uppercase">
                                    From Our Soil to Your Home
                                </span>
                            </div>
                        </Link>

                        <p className="mt-3.5 max-w-xs text-xs leading-relaxed text-emerald-100/75">
                            Fresh harvests straight from local farms to your door, with fair prices for growers and buyers alike.
                        </p>

                        {/* Social links */}
                        <div className="mt-4 flex items-center gap-2">
                            <a
                                href="https://www.facebook.com/farhanakborkhan.khan/"
                                target="_blank"
                                rel="noreferrer"
                                aria-label="Facebook"
                                className="grid size-8 place-items-center rounded-lg border border-white/10 bg-white/5 text-emerald-100/80 transition-colors hover:border-lime-300/40 hover:bg-lime-300/10 hover:text-lime-300"
                            >
                                <svg viewBox="0 0 24 24" fill="currentColor" className="size-3.5" aria-hidden="true">
                                    <path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z" />
                                </svg>
                            </a>
                            <a
                                href="https://x.com/harvestly"
                                target="_blank"
                                rel="noreferrer"
                                aria-label="X"
                                className="grid size-8 place-items-center rounded-lg border border-white/10 bg-white/5 text-emerald-100/80 transition-colors hover:border-lime-300/40 hover:bg-lime-300/10 hover:text-lime-300"
                            >
                                <svg viewBox="0 0 24 24" fill="currentColor" className="size-3.5" aria-hidden="true">
                                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                                </svg>
                            </a>
                            <a
                                href="https://www.linkedin.com/in/farhan-akbor-khan-589735336/"
                                target="_blank"
                                rel="noreferrer"
                                aria-label="LinkedIn"
                                className="grid size-8 place-items-center rounded-lg border border-white/10 bg-white/5 text-emerald-100/80 transition-colors hover:border-lime-300/40 hover:bg-lime-300/10 hover:text-lime-300"
                            >
                                <svg viewBox="0 0 24 24" fill="currentColor" className="size-3.5" aria-hidden="true">
                                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                                </svg>
                            </a>
                        </div>
                    </div>

                    {/* Explore */}
                    <div>
                        <h2 className="text-xs font-bold tracking-[0.14em] text-lime-300 uppercase">
                            Explore
                        </h2>
                        <ul className="mt-3.5 space-y-2">
                            {exploreLinks.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="group inline-flex items-center gap-1 text-xs font-medium text-emerald-100/80 transition-colors hover:text-lime-300"
                                    >
                                        {link.label}
                                        <ArrowUpRight
                                            className="size-3.5 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                            aria-hidden="true"
                                        />
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Account */}
                    <div>
                        <h2 className="text-xs font-bold tracking-[0.14em] text-lime-300 uppercase">
                            Account
                        </h2>
                        <ul className="mt-3.5 space-y-2">
                            {accountLinks.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="group inline-flex items-center gap-1 text-xs font-medium text-emerald-100/80 transition-colors hover:text-lime-300"
                                    >
                                        {link.label}
                                        <ArrowUpRight
                                            className="size-3.5 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                            aria-hidden="true"
                                        />
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h2 className="text-xs font-bold tracking-[0.14em] text-lime-300 uppercase">
                            Get in Touch
                        </h2>
                        <ul className="mt-3.5 space-y-2.5 text-xs font-medium text-emerald-100/80">
                            <li>
                                <a
                                    href={`mailto:${contactEmail}`}
                                    className="inline-flex items-center gap-2 break-all transition-colors hover:text-lime-300"
                                >
                                    <Mail className="size-3.5 shrink-0 text-lime-300" aria-hidden="true" />
                                    {contactEmail}
                                </a>
                            </li>
                            <li>
                                <a
                                    href={contactPhoneHref}
                                    className="inline-flex items-center gap-2 transition-colors hover:text-lime-300"
                                >
                                    <Phone className="size-3.5 shrink-0 text-lime-300" aria-hidden="true" />
                                    {contactPhoneDisplay}
                                </a>
                            </li>
                            <li className="inline-flex items-center gap-2">
                                <MapPin className="size-3.5 shrink-0 text-lime-300" aria-hidden="true" />
                                Dhaka, Bangladesh
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom bar */}
                <div className="mt-9 flex flex-col items-center justify-between gap-2.5 border-t border-white/10 pt-5 text-center text-xs text-emerald-100/65 sm:flex-row sm:text-left">
                    <p>© {new Date().getFullYear()} Harvestly. All rights reserved.</p>
                    <p className="inline-flex items-center gap-1.5">
                        <Leaf className="size-3.5 shrink-0 text-lime-300" aria-hidden="true" />
                        Grown with care, delivered fresh
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;