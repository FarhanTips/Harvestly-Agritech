

import { ObjectId } from "mongodb";
import { batchesCollection } from "../batches/batches.model.js";
import { ordersCollection } from "./orders.model.js";


export const createOrderService = async (newOrder) => {
    // 1. Validate batch ID
    if (!ObjectId.isValid(newOrder.batchId)) {
        throw new Error("Invalid batch ID");
    }

    // 2. Load batch
    const batch = await batchesCollection.findOne({
        _id: new ObjectId(newOrder.batchId),
    });

    if (!batch) {
        throw new Error("Batch not found");
    }

    // 3. Check minimum quantity
    if (newOrder.quantityKg < batch.minOrderKg) {
        throw new Error(`Minimum order quantity is ${batch.minOrderKg} kg`);
    }

    // 4. Check available stock
    if (batch.availableKg < newOrder.quantityKg) {
        throw new Error("Not enough stock available");
    }

    // 5. Calculate price
    const totalAmount = newOrder.quantityKg * batch.pricePerKg + batch.deliveryCharge;

    // 6. Prepare order
    const orderData = {
        ...newOrder,
        pricePerKg: batch.pricePerKg,
        deliveryCharge: batch.deliveryCharge,
        totalAmount,
        createdAt: new Date().toISOString(),
        tranId: `txn-${crypto.randomUUID()}`,
        status: "pending",
        paymentStatus: "unpaid",
    };

    // 7. Insert order
    const result = await ordersCollection.insertOne(orderData);

    return result;
};





// operator
export const getMyAllOrdersByBatchIdService = async (operatorEmail, batchId) => {
    const result = await ordersCollection.find({ operatorEmail: operatorEmail, batchId: batchId }).toArray();
    return result;
}



// user
export const getMyAllOrdersService = async (buyerEmail, reqQuery) => {
    const query = { buyerEmail: buyerEmail };

    if (reqQuery.status) {
        query.status = reqQuery.status;
    }
    const result = await ordersCollection.find(query).toArray();
    return result;
}

