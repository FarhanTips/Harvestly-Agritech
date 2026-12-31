



import { batchesCollection } from "../batches/batches.model.js";
import { ordersCollection } from "../orders/orders.model.js";
import { paymentsCollection } from "../payments/payments.model.js";
import { usersCollection } from "../users/users.model.js";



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




// operator
export const getOperatorStatsService = async (operatorEmail) => {
    const result = await batchesCollection.aggregate([
        // 1. Find operator's batches
        {
            $match: {
                operatorEmail
            }
        },

        // 2. Batch statistics
        {
            $group: {
                _id: null,

                totalBatches: {
                    $sum: 1
                },

                openBatches: {
                    $sum: {
                        $cond: [
                            { $eq: ["$status", "open"] },
                            1,
                            0
                        ]
                    }
                },

                batchIds: {
                    $push: {
                        $toString: "$_id"
                    }
                }
            }
        },

        // 3. Match orders using String batchId
        {
            $lookup: {
                from: "orders",
                localField: "batchIds",
                foreignField: "batchId",
                as: "orders"
            }
        },

        // 4. Match payments using String orderId
        {
            $lookup: {
                from: "payments",
                let: {
                    orderIds: {
                        $map: {
                            input: "$orders",
                            as: "order",
                            in: {
                                $toString: "$$order._id"
                            }
                        }
                    }
                },
                pipeline: [
                    {
                        $match: {
                            $expr: {
                                $and: [
                                    {
                                        $in: [
                                            "$orderId",
                                            "$$orderIds"
                                        ]
                                    },
                                    {
                                        $eq: ["$status", "VALID"]
                                    }
                                ]
                            }
                        }
                    }
                ],
                as: "validPayments"
            }
        },

        // 5. Calculate statistics
        {
            $project: {
                _id: 0,

                totalBatches: 1,
                openBatches: 1,

                // Total kg sold from valid payments
                totalKgSold: {
                    $sum: {
                        $map: {
                            input: "$validPayments",
                            as: "payment",
                            in: {
                                $let: {
                                    vars: {
                                        matchedOrder: {
                                            $arrayElemAt: [
                                                {
                                                    $filter: {
                                                        input: "$orders",
                                                        as: "order",
                                                        cond: {
                                                            $eq: [
                                                                {
                                                                    $toString: "$$order._id"
                                                                },
                                                                "$$payment.orderId"
                                                            ]
                                                        }
                                                    }
                                                },
                                                0
                                            ]
                                        }
                                    },
                                    in: {
                                        $ifNull: [
                                            "$$matchedOrder.quantityKg",
                                            0
                                        ]
                                    }
                                }
                            }
                        }
                    }
                },

                // Total revenue from valid payments
                totalRevenue: {
                    $sum: "$validPayments.amount"
                },

                // Refund pending amount
                refundPending: {
                    $sum: {
                        $map: {
                            input: {
                                $filter: {
                                    input: "$orders",
                                    as: "order",
                                    cond: {
                                        $eq: [
                                            "$$order.paymentStatus",
                                            "refund_pending"
                                        ]
                                    }
                                }
                            },
                            as: "order",
                            in: {
                                $ifNull: [
                                    "$$order.totalAmount",
                                    0
                                ]
                            }
                        }
                    }
                }
            }
        }
    ]).toArray();

    return result[0] || {
        totalBatches: 0,
        openBatches: 0,
        totalKgSold: 0,
        totalRevenue: 0,
        refundPending: 0
    };
};


export const getAdminStatsService = async () => {
    const [
        userStats,
        totalBatches,
        revenueStats
    ] = await Promise.all([

        // 1. Users and operators statistics
        usersCollection.aggregate([
            {
                $group: {
                    _id: null,

                    totalBuyers: {
                        $sum: {
                            $cond: [
                                { $eq: ["$userRole", "user"] },
                                1,
                                0
                            ]
                        }
                    },

                    totalOperators: {
                        $sum: {
                            $cond: [
                                { $eq: ["$userRole", "operator"] },
                                1,
                                0
                            ]
                        }
                    },

                    pendingVerification: {
                        $sum: {
                            $cond: [
                                {
                                    $and: [
                                        { $eq: ["$userRole", "operator"] },
                                        { $eq: ["$isVerified", false] }
                                    ]
                                },
                                1,
                                0
                            ]
                        }
                    }
                }
            }
        ]).toArray(),

        // 2. Total batches
        batchesCollection.countDocuments(),

        // 3. Total revenue from valid payments
        paymentsCollection.aggregate([
            {
                $match: {
                    status: "VALID"
                }
            },
            {
                $group: {
                    _id: null,
                    totalRevenue: {
                        $sum: "$amount"
                    }
                }
            }
        ]).toArray()
    ]);

    return {
        totalBuyers: userStats[0]?.totalBuyers ?? 0,
        totalOperators: userStats[0]?.totalOperators ?? 0,
        pendingVerification: userStats[0]?.pendingVerification ?? 0,
        totalBatches,
        totalRevenue: revenueStats[0]?.totalRevenue ?? 0
    };
};

