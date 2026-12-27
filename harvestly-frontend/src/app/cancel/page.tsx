import Link from "next/link";
import { Home, XCircle } from "lucide-react";

const CancelPage = () => {
    return (
        <section className="flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center bg-emerald-50/40 bg-[radial-gradient(ellipse_at_top_right,rgba(16,185,129,0.10),transparent_50%),radial-gradient(ellipse_at_bottom_left,rgba(5,150,105,0.08),transparent_45%)] px-6 py-12 text-center sm:px-8">
            <div className="mx-auto flex size-20 shrink-0 items-center justify-center rounded-full bg-amber-100 text-amber-600">
                <XCircle className="size-10" aria-hidden="true" />
            </div>

            <h1 className="mt-6 text-3xl font-extrabold tracking-tight text-stone-900 sm:text-4xl">
                Payment Cancelled
            </h1>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-stone-600 sm:text-base">
                You cancelled the payment, so your pre-order wasn&apos;t completed. Don&apos;t worry, no money was charged to your account. You can try again whenever you&apos;re ready!
            </p>

            <Link
                href="/"
                className="mt-8 inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-800"
            >
                <Home className="size-4" aria-hidden="true" />
                Go Home
            </Link>
        </section>
    );
};

export default CancelPage;
