

import { ObjectId } from "mongodb";
import { batchesCollection } from "./batches.model.js";
import { ordersCollection } from "../orders/orders.model.js";


//  Operator

export const createBatchService = async (newBatch) => {
    const result = await batchesCollection.insertOne(newBatch);
    return result;
}


export const getMyAllBatchesService = async (operatorEmail) => {
    const result = await batchesCollection.find({ operatorEmail: operatorEmail }).toArray();
    return result;
}


export const deleteBatchService = async (id, operatorEmail) => {

    // Check if batch has any confirmed order
    const confirmedOrder = await ordersCollection.findOne({
        batchId: id,
        status: "confirmed"
    });

    if (confirmedOrder) {
        return {
            success: false,
            msg: "Cannot delete batch with confirmed orders"
        };
    }

    const result = await batchesCollection.deleteOne({
        _id: new ObjectId(id),
        operatorEmail: operatorEmail
    });

    return {
        success: result.deletedCount > 0,
        msg: result.deletedCount > 0
            ? "Batch deleted successfully"
            : "Batch not found"
    };
};


export const updateBatchStatusService = async (id, body, operatorEmail) => {

    if (body.status === "cancelled") {
        const result = await batchesCollection.updateOne(
            {
                _id: new ObjectId(id),
                status: "open",
                operatorEmail: operatorEmail
            },
            {
                $set: { status: "cancelled" }
            }
        );

        if (result.modifiedCount === 0) return result;

        await ordersCollection.updateMany(
            {
                batchId: id,
                status: "confirmed",
                paymentStatus: "paid"
            },
            {
                $set: {
                    status: "cancelled",
                    paymentStatus: "refund_pending"
                }
            }
        );

        return result;
    }

    if (body.status === "dispatched") {
        const result = await batchesCollection.updateOne(
            {
                _id: new ObjectId(id),
                status: "open",
                operatorEmail: operatorEmail
            },
            {
                $set: { status: "dispatched" }
            }
        );

        if (result.modifiedCount === 0) return result;

        await ordersCollection.updateMany(
            {
                batchId: id,
                status: "confirmed",
                paymentStatus: "paid"
            },
            {
                $set: {
                    status: "dispatched"
                }
            }
        );

        return result;
    }

    if (body.status === "delivered") {
        const result = await batchesCollection.updateOne(
            {
                _id: new ObjectId(id),
                status: "dispatched",
                operatorEmail: operatorEmail
            },
            {
                $set: { status: "delivered" }
            }
        );

        if (result.modifiedCount === 0) return result;

        await ordersCollection.updateMany(
            {
                batchId: id,
                status: "dispatched",
                paymentStatus: "paid"
            },
            {
                $set: {
                    status: "delivered"
                }
            }
        );

        return result;
    }

    return { msg: "Invalid status request" };
};


export const updateBatchService = async (id, body, operatorEmail) => {

    const result = await batchesCollection.updateOne(
        {
            _id: new ObjectId(id),
            status: "open",
            operatorEmail: operatorEmail
        },
        {
            $set: {
                title: body.title,
                description: body.description,
                district: body.district,
                harvestDate: body.harvestDate,
                totalKg: body.totalKg,
                availableKg: body.availableKg,
                pricePerKg: body.pricePerKg,
                minOrderKg: body.minOrderKg,
                deliveryCharge: body.deliveryCharge,
                image: body.image
            }
        }
    );
    return result;

}



// Admin
export const getAllBatchesService = async (batchStatus) => {
    const query = (batchStatus && batchStatus !== "all")
        ? { status: batchStatus }
        : {};
    const result = await batchesCollection.find(query).toArray();
    return result;
}



// Public
export const getAllOpenBatchesService = async (reqQuery) => {
    // console.log("req.query", reqQuery);
    const query = { status: "open" };
    let sortOption = {};
    let batchLimit = 0;

    if (reqQuery) {
        if (reqQuery.district) {
            query.district = reqQuery.district;
        }

        if (reqQuery.category) {
            query.category = reqQuery.category;
        }

        // search
        if (reqQuery.search) {
            query.$or = [
                { title: { $regex: reqQuery.search, $options: "i" } },
                { cropName: { $regex: reqQuery.search, $options: "i" } },
                { farmName: { $regex: reqQuery.search, $options: "i" } },
            ];
        }

        // sort 
        if (reqQuery.sort) {
            if (reqQuery.sort === "asc") {
                sortOption = { pricePerKg: 1 };
            }

            if (reqQuery.sort === "desc") {
                sortOption = { pricePerKg: -1 };
            }

            if (reqQuery.sort === "newest") {
                sortOption = { createdAt: -1 };
            }
        }

        // limit
        if (reqQuery.limit) {
            batchLimit = Number(reqQuery.limit);
        }
    }

    if (reqQuery.page) {
        const skipPage = (Number(reqQuery.page) - 1) * 9;
        const totalBatches = await batchesCollection.countDocuments(query);
        const totalPages = Math.ceil(totalBatches / 9);

        const result = await batchesCollection.find(query).sort(sortOption).skip(skipPage).limit(9).toArray();
        return { allOpenBatches: result, totalPages, totalBatches };
    }

    const result = await batchesCollection.find(query).sort(sortOption).limit(batchLimit).toArray();
    return result;
}


export const getAllDistrictsOfAllOpenBatchesService = async () => {

    const result = await batchesCollection.find(
        { status: "open" },
        { projection: { district: 1, _id: 0 } }
    ).toArray();
    return result;
}



export const getBatchByIdService = async (id) => {

    const result = await batchesCollection.findOne({ status: "open", _id: new ObjectId(id) });
    return result;
}

