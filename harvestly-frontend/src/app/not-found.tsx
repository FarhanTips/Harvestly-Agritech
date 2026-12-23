

import Link from "next/link";
import { Package, Home, Leaf } from "lucide-react";

const GlobalNotFound = () => {
    return (
        <main className="flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center px-6 py-12 text-center sm:px-8 lg:px-12 bg-emerald-50/40 bg-[radial-gradient(ellipse_at_top_right,rgba(16,185,129,0.10),transparent_50%),radial-gradient(ellipse_at_bottom_left,rgba(5,150,105,0.08),transparent_45%)]">

            <div className="mx-auto flex size-20 shrink-0 flex-col items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                <Package className="size-10" aria-hidden="true" />
            </div>

            <p className="mt-6 text-6xl font-extrabold tracking-tighter text-emerald-600 sm:text-7xl">
                404
            </p>

            <h1 className="mt-3 text-xl font-extrabold tracking-tight text-foreground sm:text-2xl">
                This page has been rented out.
            </h1>

            <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground sm:text-base">
                The page you&apos;re looking for may have been moved, renamed, or never existed.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
                <Link
                    href="/"
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2"
                >
                    <Home className="size-4 shrink-0" aria-hidden="true" />
                    Back to Home
                </Link>

                <Link
                    href="/browse-batches"
                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-emerald-200 bg-white px-5 py-2.5 text-sm font-semibold text-emerald-600 transition-colors hover:bg-emerald-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2"
                >
                    <Leaf className="size-4 shrink-0" aria-hidden="true" />
                    Browse Harvest Batches
                </Link>
            </div>

            <p className="mt-8 text-xs text-muted-foreground">
                &copy; {new Date().getFullYear()} Harvestly. All rights reserved.
            </p>
        </main>
    );
};

export default GlobalNotFound;

