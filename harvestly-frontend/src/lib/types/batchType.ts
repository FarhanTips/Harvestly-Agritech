

export interface CreateBatchInputType {
    cropId: string;
    cropName: string;
    category: string;
    title: string;
    description: string;
    image: string;
    district: string;
    harvestDate: string;
    totalKg: number;
    availableKg: number;
    pricePerKg: number;
    minOrderKg: number;
    deliveryCharge: number;
    status: 'open' | 'dispatched' | 'delivered' | 'cancelled';
    operatorName: string;
    operatorEmail: string;
    farmName: string;
    createdAt: Date;
}


export interface BatchType extends Omit<CreateBatchInputType, "createdAt"> {
    _id: string;
    createdAt: string;
}



export interface UpdateBatchInputType {
    title: string;
    description: string;
    district: string;
    harvestDate: string;
    totalKg: number;
    availableKg: number;
    pricePerKg: number;
    minOrderKg: number;
    deliveryCharge: number;
    image: string;
}



