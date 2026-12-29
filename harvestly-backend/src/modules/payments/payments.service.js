

import { paymentsCollection } from "./payments.model.js";


export const getAllPaymentsService = async () => {
    const allPayments = await paymentsCollection.find().toArray();

    const revenueResult = await paymentsCollection.aggregate([
        {
            $match: { status: "VALID" }
        },
        {
            $group: {
                _id: null,
                totalRevenue: { $sum: "$amount" }
            }
        }
    ]).toArray();

    return {
        allPayments,
        totalRevenue: revenueResult[0]?.totalRevenue || 0
    };
}



