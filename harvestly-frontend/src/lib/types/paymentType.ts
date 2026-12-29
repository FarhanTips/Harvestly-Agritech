

export interface PaymentType {
    _id: string;
    orderId: string;
    batchId: string;
    tranId: string;
    valId: string;
    amount: number;
    currency: string;
    status: "VALID" | "CANCELLED" | "FAILED";
    cardType: string;
    buyerEmail: string;
    operatorEmail: string;
    cropName: string;
    createdAt: string;
}

