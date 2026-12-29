

import { ClipboardList, MapPin, Package, Phone, Store } from "lucide-react";
import { getMyAllOrdersByBatchId } from "@/lib/api/order";
import { OrderType } from "@/lib/types/orderType";
import { notFound } from "next/navigation";
import { orderStatusMeta, paymentStatusMeta } from "@/app/(dashboard)/_components/shared/order_style";
import { formatCurrency } from "@/app/(dashboard)/_components/dashboard-overview";



interface BatchOrdersDetailsPageProps {
    params: Promise<{ id: string }>;
}


const BatchOrdersDetailsPage = async ({
    params,
}: BatchOrdersDetailsPageProps) => {
    const { id } = await params;
    const batchOrders: OrderType[] = await getMyAllOrdersByBatchId(id);

    if (!batchOrders) notFound();

    const batchTitle = batchOrders[0]?.batchTitle ?? "Batch Orders";

    return (
        <section className="mx-auto w-full max-w-7xl px-3 py-5 sm:px-6 sm:py-8 lg:px-8 lg:py-10">
            {/* Eyebrow */}
            <div className="mb-3">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-[11px] font-bold tracking-[0.12em] text-emerald-700 uppercase">
                    <Store className="size-3.5" aria-hidden="true" />
                    Operator Dashboard
                </span>
            </div>

            {/* Header */}
            <div className="flex flex-col gap-1 pb-8 sm:pb-10">
                <h1 className="text-xl font-extrabold tracking-tight text-stone-900 sm:text-2xl">
                    {batchTitle}
                </h1>
                <p className="text-xs text-stone-500 sm:text-sm">
                    {batchOrders.length}{" "}
                    {batchOrders.length === 1 ? "order" : "orders"} listed
                </p>
            </div>

            {batchOrders.length === 0 ? (
                <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-emerald-300 bg-emerald-50/40 px-6 py-14 text-center">
                    <span className="grid size-12 place-items-center rounded-2xl bg-emerald-100 text-emerald-600">
                        <Package className="size-6" aria-hidden="true" />
                    </span>
                    <h2 className="mt-3 text-base font-bold text-stone-900">
                        No orders found
                    </h2>
                    <p className="mt-1 text-sm text-stone-500">
                        Orders for this batch will appear here once buyers check out.
                    </p>
                </div>
            ) : (
                <>
                    {/* Desktop Table */}
                    <div className="hidden overflow-x-auto rounded-2xl border border-emerald-200/80 bg-white shadow-sm shadow-emerald-900/5 lg:block">
                        <table className="w-full min-w-240 text-left text-sm">
                            <thead className="bg-linear-to-r from-emerald-600 to-teal-600 text-xs font-bold tracking-wider text-white uppercase">
                                <tr>
                                    <th className="px-4 py-4">Buyer</th>
                                    <th className="px-4 py-4">Phone</th>
                                    <th className="px-4 py-4">Delivery Address</th>
                                    <th className="px-4 py-4">Quantity</th>
                                    <th className="px-4 py-4">Amount</th>
                                    <th className="px-4 py-4">Order</th>
                                    <th className="px-4 py-4">Payment</th>
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-emerald-100/70">
                                {batchOrders.map((order) => (
                                    <tr
                                        key={order._id}
                                        className="align-top transition-colors even:bg-emerald-50/25 hover:bg-emerald-50/70"
                                    >
                                        <td className="px-4 py-3">
                                            <p className="font-bold text-stone-900">
                                                {order.buyerName}
                                            </p>
                                            <p className="text-xs text-stone-500">
                                                {order.buyerEmail}
                                            </p>
                                        </td>

                                        <td className="px-4 py-3 whitespace-nowrap text-stone-700">
                                            {order.buyerPhone}
                                        </td>

                                        <td className="max-w-60 px-4 py-3 text-stone-700">
                                            <p>{order.deliveryAddress}</p>
                                            <p className="text-xs text-stone-500">
                                                {order.deliveryDistrict}
                                            </p>
                                        </td>

                                        <td className="px-4 py-3 whitespace-nowrap font-medium text-stone-700">
                                            {order.quantityKg} kg
                                        </td>

                                        <td className="px-4 py-3 whitespace-nowrap font-bold text-emerald-700">
                                            {formatCurrency(order.totalAmount)}
                                        </td>

                                        {/* Order Status with Colored Dot */}
                                        <td className="px-4 py-3">
                                            <span
                                                className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-0.5 text-xs font-semibold capitalize ${orderStatusMeta[order.status].badge}`}
                                            >
                                                <span
                                                    className={`size-1.5 rounded-full ${orderStatusMeta[order.status].dot}`}
                                                />
                                                {order.status}
                                            </span>
                                        </td>

                                        {/* Payment Status */}
                                        <td className="px-4 py-3">
                                            <span
                                                className={`inline-flex whitespace-nowrap rounded-full border px-2.5 py-0.5 text-xs font-semibold ${paymentStatusMeta[order.paymentStatus].badge}`}
                                            >
                                                {paymentStatusMeta[order.paymentStatus].label}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* Mobile & Tablet Cards */}
                    <div className="grid gap-4 sm:grid-cols-2 lg:hidden">
                        {batchOrders.map((order) => (
                            <article
                                key={order._id}
                                className={`overflow-hidden rounded-2xl border border-stone-200 border-t-4 bg-white shadow-sm ${orderStatusMeta[order.status].border}`}
                            >
                                <div className="flex items-start justify-between gap-3 p-4">
                                    <div className="min-w-0">
                                        <h2 className="truncate text-sm font-bold text-stone-900">
                                            {order.buyerName}
                                        </h2>
                                        <p className="truncate text-xs text-stone-500">
                                            {order.buyerEmail}
                                        </p>
                                    </div>

                                    {/* Order Status with Colored Dot */}
                                    <span
                                        className={`inline-flex shrink-0 items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-semibold capitalize ${orderStatusMeta[order.status].badge}`}
                                    >
                                        <span
                                            className={`size-1.5 rounded-full ${orderStatusMeta[order.status].dot}`}
                                        />
                                        {order.status}
                                    </span>
                                </div>

                                <div className="space-y-2 border-t border-stone-100 px-4 py-3 text-xs">
                                    <div className="flex items-start gap-2 text-stone-600">
                                        <Phone
                                            className="mt-0.5 size-3.5 shrink-0 text-emerald-600"
                                            aria-hidden="true"
                                        />
                                        <span>{order.buyerPhone}</span>
                                    </div>

                                    <div className="flex items-start gap-2 text-stone-600">
                                        <MapPin
                                            className="mt-0.5 size-3.5 shrink-0 text-emerald-600"
                                            aria-hidden="true"
                                        />
                                        <span>
                                            {order.deliveryAddress},{" "}
                                            {order.deliveryDistrict}
                                        </span>
                                    </div>

                                    <div className="flex items-center justify-between gap-2 pt-1">
                                        <span className="text-stone-500">
                                            Quantity:{" "}
                                            <strong className="font-semibold text-stone-800">
                                                {order.quantityKg} kg
                                            </strong>
                                        </span>

                                        <span className="font-bold text-emerald-700">
                                            {formatCurrency(order.totalAmount)}
                                        </span>
                                    </div>
                                </div>

                                {/* Payment Footer */}
                                <div className="flex items-center justify-between border-t border-emerald-100 bg-emerald-50/40 px-4 py-2.5 text-xs">
                                    <span className="flex items-center gap-1.5 font-medium text-stone-500">
                                        <ClipboardList
                                            className="size-3.5"
                                            aria-hidden="true"
                                        />
                                        Payment
                                    </span>

                                    <span
                                        className={`inline-flex rounded-full border px-2 py-0.5 text-[11px] font-semibold ${paymentStatusMeta[order.paymentStatus].badge}`}
                                    >
                                        {paymentStatusMeta[order.paymentStatus].label}
                                    </span>
                                </div>
                            </article>
                        ))}
                    </div>
                </>
            )}
        </section>
    );
};

export default BatchOrdersDetailsPage;
