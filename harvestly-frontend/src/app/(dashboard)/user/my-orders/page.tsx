

import { CalendarDays, ClipboardList, UserRound } from "lucide-react";
import { getMyAllOrders } from "@/lib/api/order";
import { OrderType } from "@/lib/types/orderType";
import { formatCurrency, formatDate } from "../../_components/dashboard-overview";
import { StatusFilter } from "./_components/orderStatus-filter";
import { orderStatusMeta, paymentStatusMeta } from "../../_components/shared/order_style";



interface MyOrdersPageProps {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}


const MyOrdersPage = async ({ searchParams }: MyOrdersPageProps) => {
    const queryObject = await searchParams;
    // console.log("deko",queryObject);
    const query = new URLSearchParams(queryObject as Record<string, string>).toString();
    // console.log("query from searchParams", query);


    const myAllOrders: OrderType[] = await getMyAllOrders(query);
    console.log("myAllOrders", myAllOrders);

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
            <div className="flex flex-col gap-3 pb-8 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-xl font-extrabold tracking-tight text-stone-900 sm:text-2xl">
                        My Orders
                    </h1>
                    <p className="text-xs text-stone-500 sm:text-sm">
                        {myAllOrders.length} {myAllOrders.length === 1 ? "order" : "orders"} listed
                    </p>
                </div>

                <StatusFilter />
            </div>

            {myAllOrders.length === 0 ? (
                <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-emerald-300 bg-emerald-50/40 px-6 py-14 text-center">
                    <span className="grid size-12 place-items-center rounded-2xl bg-emerald-100 text-emerald-600">
                        <ClipboardList className="size-6" aria-hidden="true" />
                    </span>
                    <h2 className="mt-3 text-base font-bold text-stone-900">
                        No orders found
                    </h2>
                    <p className="mt-1 text-sm text-stone-500">
                        There are no orders to display yet.
                    </p>
                </div>
            ) : (
                <>
                    {/* Desktop Table */}
                    <div className="hidden overflow-x-auto rounded-2xl border border-emerald-200/80 bg-white shadow-sm shadow-emerald-900/5 lg:block">
                        <table className="w-full min-w-250 text-left text-sm">
                            <thead className="bg-linear-to-r from-emerald-600 to-teal-600 text-xs font-bold tracking-wider text-white uppercase">
                                <tr>
                                    <th className="px-4 py-4">Image</th>
                                    <th className="px-4 py-4">Batch Title</th>
                                    <th className="px-4 py-4">Farm Name</th>
                                    <th className="px-4 py-4">Kg</th>
                                    <th className="px-4 py-4">Total Amount</th>
                                    <th className="px-4 py-4">Harvest Date</th>
                                    <th className="px-4 py-4">Order Status</th>
                                    <th className="px-4 py-4">Payment</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-emerald-100/70">
                                {myAllOrders.map((order) => {
                                    const orderStatus = orderStatusMeta[order.status] ?? orderStatusMeta.pending;
                                    const payment = paymentStatusMeta[order.paymentStatus] ?? paymentStatusMeta.unpaid;

                                    return (
                                        <tr
                                            key={order._id}
                                            className="transition-colors even:bg-emerald-50/25 hover:bg-emerald-50/70"
                                        >
                                            <td className="px-4 py-3">
                                                <div
                                                    role="img"
                                                    aria-label={order.batchTitle}
                                                    className="size-12 rounded-xl border border-emerald-100 bg-stone-100 bg-cover bg-center ring-2 ring-emerald-50"
                                                    style={{
                                                        backgroundImage: `url("${order.image}")`,
                                                    }}
                                                />
                                            </td>
                                            <td className="px-4 py-3 font-bold text-stone-900">
                                                {order.batchTitle}
                                            </td>
                                            <td className="px-4 py-3 text-stone-700">
                                                {order.farmName}
                                            </td>
                                            <td className="px-4 py-3 font-medium whitespace-nowrap text-stone-700">
                                                {order.quantityKg} kg
                                            </td>
                                            <td className="px-4 py-3 font-medium whitespace-nowrap text-stone-700">
                                                {formatCurrency(order.totalAmount)}
                                            </td>
                                            <td className="px-4 py-3">
                                                <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-sky-200 bg-sky-50 px-2.5 py-0.5 text-xs font-medium text-sky-700">
                                                    <CalendarDays className="size-3.5" aria-hidden="true" />
                                                    {formatDate(order.harvestDate)}
                                                </span>
                                            </td>
                                            <td className="px-4 py-3">
                                                <span
                                                    className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-0.5 text-xs font-semibold capitalize ${orderStatus.badge}`}
                                                >
                                                    <span className={`size-1.5 rounded-full ${orderStatus.dot}`} />
                                                    {order.status}
                                                </span>
                                            </td>
                                            <td className="px-4 py-3">
                                                <span
                                                    className={`inline-flex whitespace-nowrap rounded-full border px-2.5 py-0.5 text-xs font-semibold ${payment.badge}`}
                                                >
                                                    {payment.label}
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
                        {myAllOrders.map((order) => {
                            const orderStatus = orderStatusMeta[order.status] ?? orderStatusMeta.pending;
                            const payment = paymentStatusMeta[order.paymentStatus] ?? paymentStatusMeta.unpaid;

                            return (
                                <article
                                    key={order._id}
                                    className={`overflow-hidden rounded-2xl border border-stone-200 border-t-4 bg-white shadow-sm ${orderStatus.border}`}
                                >
                                    <div className="flex items-start gap-3 p-4">
                                        <div
                                            role="img"
                                            aria-label={order.batchTitle}
                                            className="size-14 shrink-0 rounded-xl border border-emerald-100 bg-stone-100 bg-cover bg-center ring-2 ring-emerald-50"
                                            style={{
                                                backgroundImage: `url("${order.image}")`,
                                            }}
                                        />

                                        <div className="min-w-0 flex-1">
                                            <div className="flex items-start justify-between gap-2">
                                                <h2 className="truncate text-sm font-bold text-stone-900">
                                                    {order.batchTitle}
                                                </h2>
                                                <span
                                                    className={`inline-flex shrink-0 items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-semibold capitalize ${orderStatus.badge}`}
                                                >
                                                    <span className={`size-1.5 rounded-full ${orderStatus.dot}`} />
                                                    {order.status}
                                                </span>
                                            </div>

                                            <p className="truncate text-xs text-stone-500">
                                                {order.farmName}
                                            </p>

                                            <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                                                <span
                                                    className={`inline-flex rounded-full border px-2 py-0.5 text-xs font-semibold ${payment.badge}`}
                                                >
                                                    {payment.label}
                                                </span>
                                                <span className="text-xs font-medium text-stone-600">
                                                    {order.quantityKg} kg
                                                </span>
                                            </div>
                                        </div>
                                    </div>

                                    <div
                                        className={`flex flex-wrap items-center justify-between gap-2 border-t px-4 py-3 text-xs ${orderStatus.footer}`}
                                    >
                                        <span className="inline-flex items-center gap-1 rounded-full border border-sky-200 bg-sky-50 px-2 py-0.5 font-medium text-sky-700">
                                            <CalendarDays className="size-3" aria-hidden="true" />
                                            {formatDate(order.harvestDate)}
                                        </span>
                                        <p className="font-semibold text-stone-800">
                                            <span className="font-normal text-stone-500">
                                                Total:
                                            </span>{" "}
                                            {formatCurrency(order.totalAmount)}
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

export default MyOrdersPage;
