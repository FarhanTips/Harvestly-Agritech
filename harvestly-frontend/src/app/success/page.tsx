

import Link from "next/link";
import { CheckCircle2, CreditCard, Home } from "lucide-react";
import { getSession } from "@/lib/core/server";

const SuccessPage = async () => {
    const session = await getSession();
    const role = session?.user?.userRole;

    return (
        <section className="flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center bg-emerald-50/40 bg-[radial-gradient(ellipse_at_top_right,rgba(16,185,129,0.10),transparent_50%),radial-gradient(ellipse_at_bottom_left,rgba(5,150,105,0.08),transparent_45%)] px-6 py-12 text-center sm:px-8">
            <div className="mx-auto flex size-20 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                <CheckCircle2 className="size-10" aria-hidden="true" />
            </div>

            <h1 className="mt-6 text-3xl font-extrabold tracking-tight text-stone-900 sm:text-4xl">
                Payment Successful
            </h1>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-stone-600 sm:text-base">
                Your pre-order has been confirmed. Thank you for choosing Harvestly.
            </p>

            {role === "user" ? (
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                    <Link
                        href="/user/payments"
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-800"
                    >
                        <CreditCard className="size-4" aria-hidden="true" />
                        View Payments
                    </Link>
                    <Link
                        href="/"
                        className="inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-200 bg-white px-5 py-2.5 text-sm font-semibold text-emerald-800 transition-colors hover:bg-emerald-50"
                    >
                        <Home className="size-4" aria-hidden="true" />
                        Go Home
                    </Link>
                </div>
            ) : (
                <>
                    <p className="mt-4 max-w-sm rounded-xl border border-amber-200 bg-amber-50 px-4 py-2.5 text-sm font-medium text-amber-800">
                        {role
                            ? `You are logged in as ${role}. This page is not relevant to you.`
                            : "You are not signed in. This page is not relevant to you."}
                    </p>
                    <Link
                        href="/"
                        className="mt-8 inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-800"
                    >
                        <Home className="size-4" aria-hidden="true" />
                        Go Home
                    </Link>
                </>
            )}
        </section>
    );
};

export default SuccessPage;
