import express, { Application, Request, Response } from "express";
import cors from "cors";
import dotenv from "dotenv";
import { db } from "./config/db";
import weatherRoutes from "./routes/weatherRoutes";

dotenv.config();
db();

const app: Application = express();

app.use(cors());
app.use(express.json());

app.get('/api/health', (req: Request, res: Response) => {
    res.status(200).json({ status: 'success', message: 'GeoPulse API is running successfully' });
})

app.use("/api/weather", weatherRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
})