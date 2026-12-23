

import Link from "next/link";
import { Lock, Home } from "lucide-react";

export default function UnauthorizedPage() {
    return (
        <section className="flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center px-6 py-12 text-center sm:px-8 lg:px-12 bg-emerald-50/40 bg-[radial-gradient(ellipse_at_top_right,rgba(16,185,129,0.10),transparent_50%),radial-gradient(ellipse_at_bottom_left,rgba(5,150,105,0.08),transparent_45%)]">
            
            <div className="mx-auto flex size-20 shrink-0 flex-col items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                <Lock className="size-10" aria-hidden="true" />
            </div>

            <h1 className="mt-6 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
                Access Denied
            </h1>

            <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground sm:text-base">
                You don&apos;t have permission to view this page. Please return to the homepage.
            </p>

            <Link
                href="/"
                className="mt-8 inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2"
            >
                <Home className="size-4 shrink-0" aria-hidden="true" />
                Back to Homepage
            </Link>

            <p className="mt-8 text-xs text-muted-foreground">
                &copy; {new Date().getFullYear()} Harvestly. All rights reserved.
            </p>
        </section>
    );
}


