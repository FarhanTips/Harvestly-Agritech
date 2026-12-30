

import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { jwt } from "better-auth/plugins";


// const client = new MongoClient(process.env.MONGODB_URL as string);
// const db = client.db("Harvestly");

// export const auth = betterAuth({
//     emailAndPassword: {
//         enabled: true,
//         autoSignIn: false,
//         minPasswordLength: 6,
//         maxPasswordLength: 18,
//     },
//     socialProviders: {
//         google: {
//             clientId: process.env.GOOGLE_CLIENT_ID as string,
//             clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
//         },
//     },
//     user: {
//         additionalFields: {
//             userRole: {
//                 type: ["user", "operator", "admin"],
//                 input: true,
//                 defaultValue: "user",
//                 required: true,
//             },
//             phone: {
//                 type: "string",
//                 input: true,
//                 required: true,
//                 defaultValue: "",
//             },
//             district: {
//                 type: "string",
//                 input: true,
//                 required: true,
//                 defaultValue: "",
//             },
//             address: {
//                 type: "string",
//                 input: true,
//                 required: true,
//                 defaultValue: "",
//             },
//             farmName: {
//                 type: "string",
//                 input: true,
//                 required: false,
//             },
//             isVerified: {
//                 type: "boolean",
//                 input: true,
//                 required: false,
//             },
//         }
//     },
//     plugins: [
//         jwt({
//             jwt: {
//                 expirationTime: "2m",
//             },
//         }),
//     ],
//     database: mongodbAdapter(db, {
//         client,
//     }),
// });







function createAuthInstance(client: MongoClient) {
    const db = client.db("Harvestly");
    return betterAuth({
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
}

export type Auth = ReturnType<typeof createAuthInstance>;

type AuthCache = {
    client: MongoClient;
    authPromise: Promise<Auth>;
};

const globalForMongo = globalThis as unknown as {
    __nextGearAuth?: AuthCache;
};

function isTopologyClosed(client: MongoClient): boolean {
    const topology = (client as unknown as {
        topology?: { s?: { state?: string } };
    }).topology;
    const state = topology?.s?.state;
    return state === "closed" || state === "closing";
}

export async function getAuth(): Promise<Auth> {
    const existing = globalForMongo.__nextGearAuth;
    if (existing && !isTopologyClosed(existing.client)) {
        try {
            const authInstance = await existing.authPromise;
            if (!isTopologyClosed(existing.client)) {
                return authInstance;
            }
        } catch {
            // Reset below and create a fresh client + auth instance
        }
    }

    const client = new MongoClient(process.env.MONGODB_URL as string, {
        serverSelectionTimeoutMS: 10000,
        connectTimeoutMS: 10000,
        maxPoolSize: 10,
        minPoolSize: 0,
    });

    const clearCache = () => {
        if (globalForMongo.__nextGearAuth?.client === client) {
            delete globalForMongo.__nextGearAuth;
        }
    };

    client.on("topologyClosed", clearCache);
    client.on("close", clearCache);

    const authPromise = client
        .connect()
        .then(() => createAuthInstance(client))
        .catch((err) => {
            clearCache();
            throw err;
        });

    globalForMongo.__nextGearAuth = { client, authPromise };
    return authPromise;
}

