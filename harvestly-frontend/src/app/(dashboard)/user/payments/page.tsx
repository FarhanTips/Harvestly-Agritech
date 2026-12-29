

import { CalendarDays, ReceiptText, UserRound } from "lucide-react";
import { getMyAllPayments } from '@/lib/api/payments';
import { PaymentType } from '@/lib/types/paymentType';
import { formatCurrency } from "../../_components/dashboard-overview";
import { statusMeta } from "../../_components/shared/payment-style";



const formatDate = (value: string) =>
    new Date(value).toLocaleDateString("en-US", {
        day: "2-digit",
        month: "short",
        year: "numeric",
    });



const MyPaymentsPage = async () => {
    const myAllPayments: PaymentType[] = await getMyAllPayments();
    console.log("myAllPayments", myAllPayments);

    return (
        <section className="mx-auto w-full max-w-6xl px-3 py-5 sm:px-6 sm:py-8 lg:px-8 lg:py-10">
            {/* Eyebrow */}
            <div className="mb-3">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-200 bg-sky-50 px-3 py-1 text-[11px] font-bold tracking-[0.12em] text-sky-700 uppercase">
                    <UserRound className="size-3.5" aria-hidden="true" />
                    Buyer Dashboard
                </span>
            </div>

            {/* Header */}
            <div className="pb-8">
                <h1 className="text-xl font-extrabold tracking-tight text-stone-900 sm:text-2xl">
                    My Payments
                </h1>
                <p className="text-xs text-stone-500 sm:text-sm">
                    {myAllPayments.length} {myAllPayments.length === 1 ? "payment" : "payments"} listed
                </p>
            </div>

            {myAllPayments.length === 0 ? (
                <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-emerald-300 bg-emerald-50/40 px-6 py-14 text-center">
                    <span className="grid size-12 place-items-center rounded-2xl bg-emerald-100 text-emerald-600">
                        <ReceiptText className="size-6" aria-hidden="true" />
                    </span>
                    <h2 className="mt-3 text-base font-bold text-stone-900">
                        No payments found
                    </h2>
                    <p className="mt-1 text-sm text-stone-500">
                        There are no payments to display yet.
                    </p>
                </div>
            ) : (
                <>
                    {/* Desktop Table */}
                    <div className="hidden overflow-x-auto rounded-2xl border border-emerald-200/80 bg-white shadow-sm shadow-emerald-900/5 lg:block">
                        <table className="w-full min-w-180 text-left text-sm">
                            <thead className="bg-linear-to-r from-emerald-600 to-teal-600 text-xs font-bold tracking-wider text-white uppercase">
                                <tr>
                                    <th className="px-4 py-4">Crop</th>
                                    <th className="px-4 py-4">Operator Email</th>
                                    <th className="px-4 py-4">Amount</th>
                                    <th className="px-4 py-4">Transaction ID</th>
                                    <th className="px-4 py-4">Method</th>
                                    <th className="px-4 py-4">Status</th>
                                    <th className="px-4 py-4">Date</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-emerald-100/70">
                                {myAllPayments.map((payment) => {
                                    const status = statusMeta[payment.status] ?? statusMeta.VALID;

                                    return (
                                        <tr
                                            key={payment._id}
                                            className="transition-colors even:bg-emerald-50/25 hover:bg-emerald-50/70"
                                        >
                                            <td className="px-4 py-3 font-bold text-stone-900">
                                                {payment.cropName}
                                            </td>
                                            <td className="px-4 py-3 text-stone-700">
                                                {payment.operatorEmail}
                                            </td>
                                            <td className="px-4 py-3 font-medium whitespace-nowrap text-stone-700">
                                                {formatCurrency(payment.amount)}
                                            </td>
                                            <td className="px-4 py-3 whitespace-nowrap text-xs text-stone-500">
                                                {payment.tranId}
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
                        {myAllPayments.map((payment) => {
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
                                                    {payment.operatorEmail}
                                                </p>
                                            </div>
                                            <span
                                                className={`inline-flex shrink-0 items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-semibold capitalize ${status.badge}`}
                                            >
                                                <span className={`size-1.5 rounded-full ${status.dot}`} />
                                                {payment.status.toLowerCase()}
                                            </span>
                                        </div>

                                        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-stone-100 pt-3 text-xs">
                                            <span className="truncate text-stone-500">
                                                {payment.tranId}
                                            </span>
                                            <span className="inline-flex rounded-full border border-stone-200 bg-stone-100 px-2 py-0.5 text-xs font-semibold text-stone-700">
                                                {payment.cardType}
                                            </span>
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
                                            {formatCurrency(payment.amount)}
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

export default MyPaymentsPage;
