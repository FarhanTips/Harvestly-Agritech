

import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";

const client = new MongoClient(process.env.MONGODB_URL as string);
const db = client.db("Harvestly");

export const auth = betterAuth({
    emailAndPassword: {
        enabled: true,
        autoSignIn: false,
        minPasswordLength: 6,
        maxPasswordLength: 18,
    },
    user: {
        additionalFields: {
            userRole: {
                type: ["buyer", "operator", "admin"],
                input: true,
                defaultValue: "buyer",
                required: true,
            },
            phone: {
                type: "string",
                input: true,
                required: true,
            },
            district: {
                type: "string",
                input: true,
                required: true,
            },
            address: {
                type: "string",
                input: true,
                required: true,
            },
            farmName: {
                type: "string",
                input: true,
                required: false,
            },
            isVerified: {
                type: "boolean",
                input: true,
                required: false,
            },
        }
    },
    database: mongodbAdapter(db, {
        client,
    }),
});

