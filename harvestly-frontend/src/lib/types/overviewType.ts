

export type BuyerOverviewType = {
    totalOrders: number;
    activeOrders: number;
    totalKgPurchased: number;
    totalSpent: number;
    refundPending: number;
    failedOrders: number;
};


export interface OperatorOverviewType {
    totalBatches: number;
    openBatches: number;
    totalKgSold: number;
    totalRevenue: number;
    refundPending: number;
}


export interface AdminOverviewType {
    totalBuyers: number;
    totalOperators: number;
    pendingVerification: number;
    totalBatches: number;
    totalRevenue: number;
}


