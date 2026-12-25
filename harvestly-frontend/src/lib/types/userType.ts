

export interface UserType {
    _id: string;
    name: string;
    email: string;
    emailVerified: boolean;
    image: string;
    createdAt: string;
    updatedAt: string;
    userRole: "user" | "operator" | "admin";
    phone?: string;
    district?: string;
    address?: string;
    isVerified?: boolean;
}

