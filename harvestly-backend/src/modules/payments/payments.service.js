

import { paymentsCollection } from "./payments.model.js";


// Admin
export const getAllPaymentsService = async (reqQuery) => {
    const query = {};

    if (reqQuery.status){
        query.status = reqQuery.status;
    }
    const allPayments = await paymentsCollection.find(query).toArray();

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



// user
export const getMyAllPaymentsService = async (buyerEmail) => {

    const result = await paymentsCollection.find({buyerEmail: buyerEmail}).toArray();
    return result;
}

