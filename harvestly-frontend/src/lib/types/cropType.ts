

export interface CreateCropInputType {
    name: string;
    category: string;
    cropImage: string;
    season: string;
    description: string;
    isActive: boolean;
    createdAt: Date;
}


export interface CropType extends CreateCropInputType {
    _id: string;
}
