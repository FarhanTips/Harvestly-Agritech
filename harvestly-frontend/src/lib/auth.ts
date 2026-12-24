

import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { jwt } from "better-auth/plugins";


const client = new MongoClient(process.env.MONGODB_URL as string);
const db = client.db("Harvestly");

export const auth = betterAuth({
    emailAndPassword: {
        enabled: true,
        autoSignIn: false,
        minPasswordLength: 6,
        maxPasswordLength: 18,
    },
    socialProviders: {
        google: {
            clientId: process.env.GOOGLE_CLIENT_ID as string,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
        },
    },
    user: {
        additionalFields: {
            userRole: {
                type: ["user", "operator", "admin"],
                input: true,
                defaultValue: "user",
                required: true,
            },
            phone: {
                type: "string",
                input: true,
                required: true,
                defaultValue: "",
            },
            district: {
                type: "string",
                input: true,
                required: true,
                defaultValue: "",
            },
            address: {
                type: "string",
                input: true,
                required: true,
                defaultValue: "",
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
    plugins: [
        jwt({
            jwt: {
                expirationTime: "2m",
            },
        }),
    ],
    database: mongodbAdapter(db, {
        client,
    }),
});

