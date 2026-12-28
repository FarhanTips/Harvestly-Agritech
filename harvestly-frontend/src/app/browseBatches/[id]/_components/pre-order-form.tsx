

'use client';

import { districts } from '@/components/districts';
import { Button } from '@/components/ui/button';
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger, } from '@/components/ui/dialog';
import { Field, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { toast } from '@/components/ui/toast';
import { createOrder } from '@/lib/actions/orders';
import { authClient } from '@/lib/auth-client';
import { BatchType } from '@/lib/types/batchType';
import { CreateOrderInputType } from '@/lib/types/orderType';
import { Loader2, ShoppingBag } from 'lucide-react';
import { SyntheticEvent, useState } from 'react';


const PreOrderForm = ({ batch }: { batch: BatchType }) => {
    const { data: session, isPending } = authClient.useSession();
    // console.log("pre-order session", session);

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [quantity, setQuantity] = useState(0);

    const user = session?.user;
    const isSoldOut = batch.availableKg <= 0;
    const isDatePassed = new Date(batch.harvestDate).getTime() < new Date().setHours(0, 0, 0, 0);
    const nonBuyer = user?.userRole !== 'user';

    const kg = Number(quantity) || 0;
    const subtotal = kg * batch.pricePerKg;
    const total = kg > 0 ? subtotal + batch.deliveryCharge : 0;


    const handleSubmit = async (e: SyntheticEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!session?.user) return;
        setIsSubmitting(true);
        const formData = new FormData(e.currentTarget);

        const order: CreateOrderInputType = {
            batchId: batch._id,
            batchTitle: batch.title,
            cropName: batch.cropName,
            image: batch.image,
            harvestDate: batch.harvestDate,
            operatorEmail: batch.operatorEmail,
            farmName: batch.farmName,
            buyerName: session?.user?.name,
            buyerEmail: session?.user?.email,

            buyerPhone: String(formData.get('phone')),
            deliveryDistrict: String(formData.get('district')),
            deliveryAddress: String(formData.get('address')),
            quantityKg: Number(formData.get('quantity')),

        };

        console.log('order from form', order);

        const resultCreateOrder = await createOrder(order);
        console.log(resultCreateOrder);
        if (resultCreateOrder.insertedId) {
            toast.add({
                type: "success",
                description: "Order Posted successfully!",
            });

        }
        else {
            toast.add({
                type: "error",
                description: "Failed to Order",
            });
            setIsSubmitting(false);
            return;
        }

        const resultPaymentInit = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/payments/init`, {
            method: "POST",
            headers: {
                "content-type": "application/json",
            },
            body: JSON.stringify({ orderId: resultCreateOrder.insertedId }),
        })
        const paymentData = await resultPaymentInit.json();

        if (!resultPaymentInit.ok) {
            throw new Error(paymentData.message || "Payment initialization failed");
        }

        if (!paymentData.url) {
            throw new Error("Payment gateway URL not found");
        }

        // Redirect to SSLCommerz
        window.location.href = paymentData.url;
        setIsSubmitting(false);

    };

    return (
        <Dialog>
            <DialogTrigger
                render={
                    <Button
                        type="button"
                        disabled={isPending || isSoldOut || nonBuyer || isDatePassed}
                        className="mt-5 h-11 w-full cursor-pointer gap-2 rounded-xl bg-emerald-700 text-sm font-bold text-white shadow-sm hover:bg-emerald-800 active:scale-[0.99] disabled:cursor-not-allowed disabled:bg-stone-300 disabled:text-stone-500"
                    />
                }
            >
                <ShoppingBag className="size-4" aria-hidden="true" />
                {isDatePassed ? 'Harvest Date Passed' : isSoldOut ? 'Sold Out' : 'Pre-order Now'}
            </DialogTrigger>

            <DialogContent className="max-h-[90vh] overflow-y-auto md:max-w-xl">
                <DialogHeader>
                    <DialogTitle>Pre-order this batch</DialogTitle>
                    <DialogDescription>
                        Confirm your details and quantity to place a pre-order.
                    </DialogDescription>
                </DialogHeader>

                <form onSubmit={handleSubmit}>
                    <FieldGroup className="gap-4">
                        <div className="grid gap-4 sm:grid-cols-2">
                            <Field>
                                <FieldLabel htmlFor="name">Name</FieldLabel>
                                <Input
                                    id="name"
                                    defaultValue={user?.name ?? ''}
                                    readOnly
                                    className="cursor-not-allowed bg-stone-100 text-stone-600"
                                />
                            </Field>

                            <Field>
                                <FieldLabel htmlFor="email">Email</FieldLabel>
                                <Input
                                    id="email"
                                    type="email"
                                    defaultValue={user?.email ?? ''}
                                    readOnly
                                    className="cursor-not-allowed bg-stone-100 text-stone-600"
                                />
                            </Field>
                        </div>

                        <Field>
                            <FieldLabel htmlFor="phone">Phone</FieldLabel>
                            <Input
                                id="phone"
                                name="phone"
                                type="tel"
                                defaultValue={user?.phone ?? ''}
                                required
                            />
                        </Field>

                        <div className="grid gap-4 sm:grid-cols-2">
                            <Field>
                                <FieldLabel htmlFor="district">Delivery District</FieldLabel>
                                <select
                                    id="district"
                                    name="district"
                                    defaultValue={user?.district || batch.district}
                                    className="h-10 w-full rounded-lg border px-3 text-sm"
                                    required
                                >
                                    {districts.map((d) => (
                                        <option key={d} value={d}>
                                            {d}
                                        </option>
                                    ))}
                                </select>
                            </Field>

                            <Field>
                                <FieldLabel htmlFor="quantity">Quantity (kg)</FieldLabel>
                                <Input
                                    id="quantity"
                                    name="quantity"
                                    type="number"
                                    step="1"
                                    min={batch.minOrderKg}
                                    max={batch.availableKg}
                                    onChange={(e) => setQuantity(Number(e.target.value))}
                                    required
                                />
                                <p className="text-xs text-muted-foreground">
                                    Minimum {batch.minOrderKg} kg, Maximum {batch.availableKg} kg
                                </p>
                            </Field>
                        </div>

                        <Field>
                            <FieldLabel htmlFor="address">Delivery Address</FieldLabel>
                            <textarea
                                id="address"
                                name="address"
                                defaultValue={user?.address ?? ''}
                                placeholder="Enter your full delivery address"
                                className="min-h-20 w-full rounded-lg border p-3 text-sm"
                                required
                            />
                        </Field>

                        <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-4 text-sm">
                            <div className="flex justify-between text-stone-600">
                                <span>
                                    {kg} kg × ৳ {batch.pricePerKg}
                                </span>
                                <span className="tabular-nums">৳ {subtotal.toFixed(2)}</span>
                            </div>
                            <div className="mt-1.5 flex justify-between text-stone-600">
                                <span>Delivery charge</span>
                                <span className="tabular-nums">৳ {batch.deliveryCharge.toFixed(2)}</span>
                            </div>
                            <div className="mt-2 flex justify-between border-t border-emerald-200 pt-2 font-bold text-emerald-900">
                                <span>Total</span>
                                <span className="tabular-nums">৳ {total.toFixed(2)}</span>
                            </div>
                        </div>
                    </FieldGroup>

                    <DialogFooter className="mt-6">
                        <DialogClose render={<Button type="button" variant="outline">Cancel</Button>} />

                        <Button type="submit" variant="destructive" disabled={isSubmitting}>
                            {isSubmitting ? (
                                <>
                                    <Loader2 className="mr-2 size-4 animate-spin" />
                                    Processing...
                                </>
                            ) : (
                                `Pay ${total > 0 ? `৳ ${total.toFixed(2)} ` : ''}with SSLCommerz`
                            )}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
};

export default PreOrderForm;
