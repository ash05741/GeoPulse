import { Request, Response } from "express";
import { parseRawWeatherData } from "../services/aiService";
import WeatherLog from "../models/WeatherLog";

export const processAndSaveReport = async (req: Request, res: Response): Promise<void> => {
    try {
        const { rawText } = req.body;

        if (!rawText) {
            res.status(400).json({ success: false, error: "Missing requierd Property: rawText" })
            return;
        }

        const structuredData = await parseRawWeatherData(rawText);

        const newLog = new WeatherLog({
            location: structuredData.location,
            date: new Date(structuredData.date),
            temperature: structuredData.temperature,
            rainfall: structuredData.rainfall,
            notes: structuredData.notes
        });

        await newLog.save();
        res.status(200).json({
            succes: true,
            meddage: "Weather Log created successfully",
            data: newLog
        });
    } catch (error) {
        res.status(500).json({
            success: false, error: (error as Error).message
        });
    }
};
