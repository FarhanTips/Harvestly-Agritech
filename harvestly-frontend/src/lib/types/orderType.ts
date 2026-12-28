

export interface CreateOrderInputType {
    batchId: string;
    batchTitle: string;
    cropName: string;
    image: string;
    harvestDate: string;
    operatorEmail: string;
    farmName: string;
    buyerName: string;
    buyerEmail: string;

    buyerPhone: string;
    deliveryDistrict: string;
    deliveryAddress: string;
    quantityKg: number;

}



export interface OrderType {
    _id: string;
    batchId: string;
    batchTitle: string;
    cropName: string;
    image: string;
    harvestDate: string;
    operatorEmail: string;
    farmName: string;
    buyerName: string;
    buyerEmail: string;
    buyerPhone: string;
    deliveryDistrict: string;
    deliveryAddress: string;
    quantityKg: number;
    pricePerKg: number;
    deliveryCharge: number;
    totalAmount: number;
    createdAt: string;
    tranId: string;
    status: "pending" | "confirmed" | "dispatched" | "delivered" | "failed" | "cancelled";
    paymentStatus: "unpaid" | "paid" | "refund_pending";
}


