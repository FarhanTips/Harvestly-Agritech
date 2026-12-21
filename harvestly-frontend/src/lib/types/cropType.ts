

export interface CreateCropInput {
    name: string;
    category: string;
    cropImage: string;
    season: string;
    description: string;
    isActive: boolean;
    createdAt: Date;
}


export interface Crop extends CreateCropInput {
    _id: string;
}
