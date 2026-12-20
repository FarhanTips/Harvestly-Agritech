"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { House, Menu, X, Sprout, Leaf } from "lucide-react";
import { cn } from "@/lib/utils";
import logo from "@/assets/logo.png";
import UserInfo from "./userInfo";

const NavBar = () => {
    const pathname = usePathname();
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    // Scroll subscription — subscribe to the window scroll event.
    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 8);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    const navItems = [
        { href: "/", label: "Home", icon: House, active: pathname === "/" },
        {
            href: "/browseBatches",
            label: "Harvest Batches",
            icon: Leaf,
            active: pathname === "/browseBatches",
        },
        {
            href: "/about",
            label: "About",
            icon: Sprout,
            active: pathname === "/about",
        },
    ];

    const closeMobile = () => setMobileOpen(false);

    return (
        <header
            className={cn(
                "sticky top-0 z-50 border-b border-emerald-100 bg-white/85 backdrop-blur-xl transition-all duration-300",
                scrolled && "shadow-[0_4px_20px_-8px_rgba(5,150,105,0.25)]"
            )}
        >
            <div className="mx-auto flex h-16 w-[92%] max-w-7xl items-center justify-between gap-3 sm:h-18">
                {/* Logo */}
                <Link
                    href="/"
                    onClick={closeMobile}
                    className="flex shrink-0 items-center gap-2.5"
                >
                    <Image
                        src={logo}
                        alt="Harvestly logo"
                        className="size-9 rounded-full object-cover ring-2 ring-emerald-100 sm:size-13"
                    />

                    <div className="flex flex-col">
                        <span className="text-[16px] leading-none font-extrabold tracking-[0.12em] text-slate-900 sm:text-[19px]">
                            Har<span className="text-emerald-600">vestly</span>
                            
                        </span>

                        <span className="mt-1 hidden text-[9px] font-semibold tracking-[0.12em] text-slate-500 uppercase sm:block">
                            From Our Soil to Your Home
                        </span>
                    </div>
                </Link>

                {/* Desktop Navigation */}
                <nav
                    className="hidden items-center gap-1 rounded-full border border-emerald-100 bg-emerald-50/70 p-1 md:flex"
                    aria-label="Main navigation"
                >
                    {navItems.map(({ href, label, icon: Icon, active }) => (
                        <Link
                            key={href}
                            href={href}
                            aria-current={active ? "page" : undefined}
                            className={cn(
                                "flex items-center gap-2 rounded-full px-4 py-2 text-[13px] font-semibold transition-colors duration-200",
                                active
                                    ? "bg-emerald-600 text-white shadow-sm shadow-emerald-600/30"
                                    : "text-slate-600 hover:bg-white hover:text-emerald-700"
                            )}
                        >
                            <Icon className="size-4" />
                            {label}
                        </Link>
                    ))}
                </nav>

                {/* Right side: User actions + Mobile toggle */}
                <div className="flex shrink-0 items-center gap-2">
                    <UserInfo />

                    <button
                        type="button"
                        onClick={() => setMobileOpen((o) => !o)}
                        aria-expanded={mobileOpen}
                        aria-controls="mobile-nav"
                        aria-label={mobileOpen ? "Close menu" : "Open menu"}
                        className="grid size-9 place-items-center rounded-xl border border-emerald-100 bg-white text-emerald-700 shadow-sm transition-colors duration-200 hover:bg-emerald-50 active:scale-95 md:hidden"
                    >
                        {mobileOpen ? (
                            <X className="size-4" aria-hidden="true" />
                        ) : (
                            <Menu className="size-4" aria-hidden="true" />
                        )}
                    </button>
                </div>
            </div>

            {/* Mobile navigation */}
            <div
                id="mobile-nav"
                className={cn(
                    "overflow-hidden bg-white/95 transition-all duration-300 ease-out md:hidden",
                    mobileOpen ? "max-h-40 border-t border-emerald-100" : "max-h-0"
                )}
            >
                <nav
                    className="mx-auto flex w-[92%] items-center gap-2 py-2.5"
                    aria-label="Mobile navigation"
                >
                    {navItems.map(({ href, label, icon: Icon, active }) => (
                        <Link
                            key={href}
                            href={href}
                            onClick={closeMobile}
                            aria-current={active ? "page" : undefined}
                            className={cn(
                                "flex flex-1 items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-xs font-semibold transition-colors duration-200",
                                active
                                    ? "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-100"
                                    : "text-slate-600 hover:bg-emerald-50/60 hover:text-emerald-700"
                            )}
                        >
                            <Icon className="size-3.5" />
                            {label}
                        </Link>
                    ))}
                </nav>
            </div>
        </header>
    );
};

export default NavBar;
