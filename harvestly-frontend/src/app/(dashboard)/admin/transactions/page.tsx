

import { CalendarDays, ReceiptText, ShieldCheck, Wallet } from "lucide-react";
import { getAllPayments } from "@/lib/api/payments";
import { PaymentType } from "@/lib/types/paymentType";



interface AllPaymentsType {
    allPayments: PaymentType[];
    totalRevenue: number;
}

const statusMeta: Record<
    PaymentType["status"],
    { badge: string; dot: string; border: string; footer: string }
> = {
    VALID: {
        badge: "border-emerald-200 bg-emerald-50 text-emerald-700",
        dot: "bg-emerald-500",
        border: "border-t-emerald-500",
        footer: "border-emerald-100 bg-emerald-50/40",
    },
    CANCELLED: {
        badge: "border-amber-200 bg-amber-50 text-amber-700",
        dot: "bg-amber-500",
        border: "border-t-amber-500",
        footer: "border-amber-100 bg-amber-50/40",
    },
    FAILED: {
        badge: "border-rose-200 bg-rose-50 text-rose-700",
        dot: "bg-rose-500",
        border: "border-t-rose-400",
        footer: "border-rose-100 bg-rose-50/35",
    },
};

const formatDate = (value: string) =>
    new Date(value).toLocaleDateString("en-US", {
        day: "2-digit",
        month: "short",
        year: "numeric",
    });

const formatAmount = (payment: PaymentType) =>
    `${payment.amount.toLocaleString()} ${payment.currency}`;

const AllTransactionsPage = async () => {
    const { allPayments, totalRevenue }: AllPaymentsType = await getAllPayments();
    const currency = allPayments[0]?.currency ?? "BDT";

    return (
        <section className="mx-auto w-full max-w-6xl px-3 py-5 sm:px-6 sm:py-8 lg:px-8 lg:py-10">
            {/* Eyebrow */}
            <div className="mb-3">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-[11px] font-bold tracking-[0.12em] text-amber-700 uppercase">
                    <ShieldCheck className="size-3.5" aria-hidden="true" />
                    Admin Dashboard
                </span>
            </div>

            {/* Header */}
            <div className="flex flex-col gap-3 pb-8 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-xl font-extrabold tracking-tight text-stone-900 sm:text-2xl">
                        All Transactions
                    </h1>
                    <p className="text-xs text-stone-500 sm:text-sm">
                        {allPayments.length} {allPayments.length === 1 ? "transaction" : "transactions"} listed
                    </p>
                </div>
            </div>

            {/* Total Valid Revenue */}
            <div className="mb-6 flex items-center gap-3 rounded-2xl border border-emerald-200/80 bg-white p-4 shadow-sm shadow-emerald-900/5 sm:p-5">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-emerald-100 text-emerald-600">
                    <Wallet className="size-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                    <p className="text-[11px] font-bold tracking-[0.12em] text-stone-500 uppercase">
                        Total Valid Revenue
                    </p>
                    <p className="truncate text-xl font-extrabold tracking-tight text-stone-900 sm:text-2xl">
                        {(totalRevenue ?? 0).toLocaleString()} {currency}
                    </p>
                </div>
            </div>

            {allPayments.length === 0 ? (
                <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-emerald-300 bg-emerald-50/40 px-6 py-14 text-center">
                    <span className="grid size-12 place-items-center rounded-2xl bg-emerald-100 text-emerald-600">
                        <ReceiptText className="size-6" aria-hidden="true" />
                    </span>
                    <h2 className="mt-3 text-base font-bold text-stone-900">
                        No transactions found
                    </h2>
                    <p className="mt-1 text-sm text-stone-500">
                        There are no transactions to display yet.
                    </p>
                </div>
            ) : (
                <>
                    {/* Desktop Table */}
                    <div className="hidden overflow-x-auto rounded-2xl border border-emerald-200/80 bg-white shadow-sm shadow-emerald-900/5 lg:block">
                        <table className="w-full min-w-215 text-left text-sm">
                            <thead className="bg-linear-to-r from-emerald-600 to-teal-600 text-xs font-bold tracking-wider text-white uppercase">
                                <tr>
                                    <th className="px-4 py-4">Transaction ID</th>
                                    <th className="px-4 py-4">Buyer Email</th>
                                    <th className="px-4 py-4">Operator Email</th>
                                    <th className="px-4 py-4">Crop</th>
                                    <th className="px-4 py-4">Amount</th>
                                    <th className="px-4 py-4">Method</th>
                                    <th className="px-4 py-4">Status</th>
                                    <th className="px-4 py-4">Date</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-emerald-100/70">
                                {allPayments.map((payment) => {
                                    const status = statusMeta[payment.status] ?? statusMeta.VALID;

                                    return (
                                        <tr
                                            key={payment._id}
                                            className="transition-colors even:bg-emerald-50/25 hover:bg-emerald-50/70"
                                        >
                                            <td className="px-4 py-3 whitespace-nowrap text-xs text-stone-500">
                                                {payment.tranId}
                                            </td>
                                            <td className="px-4 py-3 text-stone-700">
                                                {payment.buyerEmail}
                                            </td>
                                            <td className="px-4 py-3 text-stone-700">
                                                {payment.operatorEmail}
                                            </td>
                                            <td className="px-4 py-3 font-bold text-stone-900">
                                                {payment.cropName}
                                            </td>
                                            <td className="px-4 py-3 whitespace-nowrap font-medium text-stone-700">
                                                {formatAmount(payment)}
                                            </td>
                                            <td className="px-4 py-3">
                                                <span className="inline-flex rounded-full border border-stone-200 bg-stone-100 px-2.5 py-0.5 text-xs font-semibold text-stone-700">
                                                    {payment.cardType}
                                                </span>
                                            </td>
                                            <td className="px-4 py-3">
                                                <span
                                                    className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-0.5 text-xs font-semibold capitalize ${status.badge}`}
                                                >
                                                    <span className={`size-1.5 rounded-full ${status.dot}`} />
                                                    {payment.status.toLowerCase()}
                                                </span>
                                            </td>
                                            <td className="px-4 py-3">
                                                <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-sky-200 bg-sky-50 px-2.5 py-0.5 text-xs font-medium text-sky-700">
                                                    <CalendarDays className="size-3.5" aria-hidden="true" />
                                                    {formatDate(payment.createdAt)}
                                                </span>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>

                    {/* Mobile & Tablet Cards */}
                    <div className="grid gap-4 sm:grid-cols-2 lg:hidden">
                        {allPayments.map((payment) => {
                            const status = statusMeta[payment.status] ?? statusMeta.VALID;

                            return (
                                <article
                                    key={payment._id}
                                    className={`overflow-hidden rounded-2xl border border-stone-200 border-t-4 bg-white shadow-sm ${status.border}`}
                                >
                                    <div className="p-4">
                                        <div className="flex items-start justify-between gap-2">
                                            <div className="min-w-0">
                                                <h2 className="truncate text-sm font-bold text-stone-900">
                                                    {payment.cropName}
                                                </h2>
                                                <p className="truncate text-xs text-stone-500">
                                                    {payment.tranId}
                                                </p>
                                            </div>
                                            <span
                                                className={`inline-flex shrink-0 items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-semibold capitalize ${status.badge}`}
                                            >
                                                <span className={`size-1.5 rounded-full ${status.dot}`} />
                                                {payment.status.toLowerCase()}
                                            </span>
                                        </div>

                                        <div className="mt-3 space-y-1 border-t border-stone-100 pt-3 text-xs">
                                            <p className="truncate text-stone-600">
                                                <span className="font-bold text-stone-900">Buyer:</span>{" "}
                                                {payment.buyerEmail}
                                            </p>
                                            <p className="truncate text-stone-600">
                                                <span className="font-bold text-stone-900">Operator:</span>{" "}
                                                {payment.operatorEmail}
                                            </p>
                                            <div className="pt-1">
                                                <span className="inline-flex rounded-full border border-stone-200 bg-stone-100 px-2 py-0.5 text-xs font-semibold text-stone-700">
                                                    {payment.cardType}
                                                </span>
                                            </div>
                                        </div>
                                    </div>

                                    <div
                                        className={`flex flex-wrap items-center justify-between gap-2 border-t px-4 py-3 text-xs ${status.footer}`}
                                    >
                                        <span className="inline-flex items-center gap-1 rounded-full border border-sky-200 bg-sky-50 px-2 py-0.5 font-medium text-sky-700">
                                            <CalendarDays className="size-3" aria-hidden="true" />
                                            {formatDate(payment.createdAt)}
                                        </span>
                                        <p className="font-semibold text-stone-800">
                                            <span className="font-normal text-stone-500">
                                                Amount:
                                            </span>{" "}
                                            {formatAmount(payment)}
                                        </p>
                                    </div>
                                </article>
                            );
                        })}
                    </div>
                </>
            )}
        </section>
    );
};

export default AllTransactionsPage;
