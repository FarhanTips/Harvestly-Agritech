

import { Router } from "express";
import 'dotenv/config';
import SSLCommerzPayment from "sslcommerz-lts";
import { ordersCollection } from "../orders/orders.model.js";
import { ObjectId } from "mongodb";
import 'dotenv/config';
import { batchesCollection } from "../batches/batches.model.js";
import { paymentsCollection } from "./payments.model.js";
import { verifyToken } from "../../config/jwtTokenVerify.js";
import { verifyAdmin, verifyUser } from "../../config/verifyAcoountHolder.js";
import { getAllPaymentsController, getMyAllPaymentsController } from "./payments.controller.js";



export const paymentRouter = Router();

// Admin
paymentRouter.get("/all-payments", verifyToken, verifyAdmin, getAllPaymentsController);


// user
paymentRouter.get("/my-all-payments", verifyToken , verifyUser, getMyAllPaymentsController);


const getSSLCz = () => {
    const sslcz = new SSLCommerzPayment(
        process.env.SSL_COMMERZ_STORE_ID,
        process.env.SSL_COMMERZ_STORE_PASS,
        process.env.SSL_COMMERZ_STORE_IS_LIVE === "true"
    )

    return sslcz;
}

paymentRouter.post('/success', async (req, res) => {
    // console.log("success on server body", req.body);
    const { tran_id, val_id } = req.body;
    const validationData = { val_id };

    const validationRes = await getSSLCz().validate(validationData);
    console.log("after validation", validationRes);

    if (validationRes.status === "VALID" && tran_id === validationRes.tran_id) {

        const updateOrder = await ordersCollection.updateOne(
            {
                _id: new ObjectId(validationRes.value_a),
                paymentStatus: { $ne: "paid" }
            },
            {
                $set: {
                    status: "confirmed",
                    paymentStatus: "paid"
                }
            }
        );
        // checks duplicate
        if (updateOrder.modifiedCount === 0) {
            return res.redirect(`${process.env.FRONTEND_URL}/success`);
        }

        const OrderById = await ordersCollection.findOne({ _id: new ObjectId(validationRes.value_a) });


        const updateBatch = await batchesCollection.updateOne(
            { _id: new ObjectId(OrderById.batchId) },
            {
                $inc: {
                    availableKg: -OrderById.quantityKg
                }
            }
        );

        const paymentData = {
            orderId: validationRes.value_a,
            batchId: OrderById.batchId,

            tranId: validationRes.tran_id,
            valId: validationRes.val_id,

            amount: Number(validationRes.amount),
            currency: validationRes.currency,

            status: "VALID",

            cardType: validationRes.card_type,

            buyerEmail: OrderById.buyerEmail,
            operatorEmail: OrderById.operatorEmail,
            cropName: OrderById.cropName,

            createdAt: new Date().toISOString()
        };
        const result = await paymentsCollection.insertOne(paymentData);

        return res.redirect(`${process.env.FRONTEND_URL}/success`);
    }
    res.redirect(`${process.env.FRONTEND_URL}/unauthorized`);
})

paymentRouter.post('/failure', async (req, res) => {
    // console.log("failure on server body", req.body);
    const { tran_id, amount, currency, card_type, status } = req.body;

    if (status === "FAILED") {
        await ordersCollection.updateOne(
            {
                tranId: tran_id,
                status: "pending"
            },
            {
                $set: {
                    status: "failed"
                }
            }
        );

        const OrderById = await ordersCollection.findOne({ tranId: tran_id });
        const paymentData = {
            orderId: OrderById._id,
            batchId: OrderById.batchId,

            tranId: tran_id,

            amount: Number(amount),
            currency: currency,

            status: "FAILED",

            cardType: card_type,

            buyerEmail: OrderById.buyerEmail,
            operatorEmail: OrderById.operatorEmail,
            cropName: OrderById.cropName,

            createdAt: new Date().toISOString()
        };
        const result = await paymentsCollection.insertOne(paymentData);

        return res.redirect(`${process.env.FRONTEND_URL}/failure`);
    }


    res.redirect(`${process.env.FRONTEND_URL}/unauthorized`);
})

paymentRouter.post('/cancel', async (req, res) => {
    // console.log("cancel on server body", req.body);
    const { tran_id, amount, currency, card_type, status } = req.body;

    if (status === "CANCELLED") {
        await ordersCollection.updateOne(
            {
                tranId: tran_id,
                status: "pending"
            },
            {
                $set: {
                    status: "failed"
                }
            }
        );

        const OrderById = await ordersCollection.findOne({ tranId: tran_id });
        const paymentData = {
            orderId: OrderById._id,
            batchId: OrderById.batchId,

            tranId: tran_id,

            amount: Number(amount),
            currency: currency,

            status: "CANCELLED",

            cardType: card_type,

            buyerEmail: OrderById.buyerEmail,
            operatorEmail: OrderById.operatorEmail,
            cropName: OrderById.cropName,

            createdAt: new Date().toISOString()
        };
        const result = await paymentsCollection.insertOne(paymentData);
        console.log("FRONTEND_URL:", process.env.FRONTEND_URL);
        console.log(
            "REDIRECT URL:",
            `${process.env.FRONTEND_URL}/cancel`
        );

        return res.redirect(`${process.env.FRONTEND_URL}/cancel`);
    }


    res.redirect(`${process.env.FRONTEND_URL}/unauthorized`);
})

//sslcommerz init
paymentRouter.post('/init', async (req, res) => {
    console.log("req.body", req.body);
    const order = await ordersCollection.findOne({
        _id: new ObjectId(req.body.orderId),
    });

    if (!order) {
        return res.status(404).send({
            message: "Order not found",
        });
    }
    const data = {
        total_amount: order.totalAmount,
        currency: 'BDT',
        tran_id: order.tranId,
        success_url: `${process.env.BACKEND_URL}/api/v1/payments/success`,
        fail_url: `${process.env.BACKEND_URL}/api/v1/payments/failure`,
        cancel_url: `${process.env.BACKEND_URL}/api/v1/payments/cancel`,
        ipn_url: 'http://localhost:3030/ipn',
        shipping_method: 'Courier',
        product_name: 'Computer.',
        product_category: 'Electronic',
        product_profile: 'general',
        cus_name: 'Customer Name',
        cus_email: 'customer@example.com',
        cus_add1: 'Dhaka',
        cus_add2: 'Dhaka',
        cus_city: 'Dhaka',
        cus_state: 'Dhaka',
        cus_postcode: '1000',
        cus_country: 'Bangladesh',
        cus_phone: '01711111111',
        cus_fax: '01711111111',
        ship_name: 'Customer Name',
        ship_add1: 'Dhaka',
        ship_add2: 'Dhaka',
        ship_city: 'Dhaka',
        ship_state: 'Dhaka',
        ship_postcode: 1000,
        ship_country: 'Bangladesh',
        value_a: `${req.body.orderId}`
    };
    const sslcz = new SSLCommerzPayment(
        process.env.SSL_COMMERZ_STORE_ID,
        process.env.SSL_COMMERZ_STORE_PASS,
        process.env.SSL_COMMERZ_STORE_IS_LIVE === "true"
    )
    sslcz.init(data).then(apiResponse => {
        // Redirect the user to payment gateway
        let GatewayPageURL = apiResponse.GatewayPageURL
        res.send({ url: GatewayPageURL })
        console.log('Redirecting to: ', GatewayPageURL)
    });
})




