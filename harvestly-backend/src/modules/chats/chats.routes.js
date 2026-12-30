

import { Router } from "express";
import 'dotenv/config';
import { GoogleGenAI } from "@google/genai";
import { verifyToken } from "../../config/jwtTokenVerify.js";
import { HARVESTLY_SYSTEM_INSTRUCTION } from "./faq.js";

export const chatRouter = Router();

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

chatRouter.get("/general", async (req, res) => {
    // console.log("Selected Gemini Model:", process.env.GEMINI_AI_MODEL);
    const interaction = await ai.interactions.create({
        model: process.env.GEMINI_AI_MODEL,
        input: "What is the capital of turkey",
    });
    console.log(interaction.output_text);

    res.send({
        msg: interaction.output_text
    })
})

chatRouter.post("/general", verifyToken, async (req, res) => {
    const message = typeof req.body?.message === "string" ? req.body.message.trim() : "";

    if (!message) {
        return res.status(400).send({ msg: "Message is required" });
    }

    if (message.length > 2000) {
        return res.status(400).send({ msg: "Message is too long (max 2000 characters)" });
    }

    try {
        const interaction = await ai.interactions.create({
            model: process.env.GEMINI_AI_MODEL,
            input: message,
            system_instruction: HARVESTLY_SYSTEM_INSTRUCTION,
        });

        res.send({
            reply: interaction.output_text,
        });
    } catch (error) {
        console.error("Chat error:", error);
        res.status(500).send({ msg: "Failed to get response from AI" });
    }
});





