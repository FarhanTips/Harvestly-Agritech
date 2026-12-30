



import { ordersCollection } from "../orders/orders.model.js";



// user
export const getBuyerStatsService = async (buyerEmail) => {

    const result = await ordersCollection.aggregate([
        {
            $match: {
                buyerEmail
            }
        },
        {
            $lookup: {
                from: "payments",
                let: { orderId: "$_id" },
                pipeline: [
                    {
                        $match: {
                            status: "VALID",
                            $expr: {
                                $or: [
                                    { $eq: ["$orderId", "$$orderId"] },
                                    {
                                        $eq: [
                                            { $toString: "$orderId" },
                                            { $toString: "$$orderId" }
                                        ]
                                    }
                                ]
                            }
                        }
                    }
                ],
                as: "validPayments"
            }
        },
        {
            $group: {
                _id: null,

                // Total Orders
                totalOrders: {
                    $sum: 1
                },

                // Active Orders
                activeOrders: {
                    $sum: {
                        $cond: [
                            {
                                $in: ["$status", ["confirmed", "dispatched"]]
                            },
                            1,
                            0
                        ]
                    }
                },

                // Total Kg Purchased
                totalKgPurchased: {
                    $sum: {
                        $cond: [
                            { $gt: [{ $size: "$validPayments" }, 0] },
                            "$quantityKg",
                            0
                        ]
                    }
                },

                // Total Spent
                totalSpent: {
                    $sum: {
                        $sum: {
                            $map: {
                                input: "$validPayments",
                                as: "payment",
                                in: {
                                    $convert: {
                                        input: "$$payment.amount",
                                        to: "double",
                                        onError: 0,
                                        onNull: 0
                                    }
                                }
                            }
                        }
                    }
                },

                // Refund Pay
                refundPending: {
                    $sum: {
                        $cond: [
                            { $eq: ["$paymentStatus", "refund_pending"] },
                            "$totalAmount",
                            0
                        ]
                    }
                },

                // Failed Orders
                failedOrders: {
                    $sum: {
                        $cond: [
                            { $eq: ["$status", "failed"] },
                            1,
                            0
                        ]
                    }
                }
            }
        },
        {
            $project: {
                _id: 0,
                totalOrders: 1,
                activeOrders: 1,
                totalKgPurchased: 1,
                totalSpent: 1,
                refundPending: 1,
                failedOrders: 1
            }
        }
    ]).toArray();

    return result[0] ?? {
        totalOrders: 0,
        activeOrders: 0,
        totalKgPurchased: 0,
        totalSpent: 0,
        refundPending: 0,
        failedOrders: 0
    };
};

