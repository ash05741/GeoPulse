import mongoose, { Schema, Document } from "mongoose";

export interface IWeatherLog extends Document {
    location: String;
    date: Date;
    temperature: number;
    rainfall: number;
    humidity: number;
    windSpeed: number;
    weatherCondition: string;
    notes: string;
}

const WeatherLogSchema: Schema = new Schema({
    location: { type: String, required: true },
    date: { type: Date, required: true },
    temperature: { type: Number, required: true },
    rainfall: { type: Number, required: true },
    humidity: { type: Number, required: true },
    windSpeed: { type: Number, required: true },
    weatherCondition: { type: String, required: true },
    notes: { type: String },
}, {
    timestamps: true
})

export default mongoose.model<IWeatherLog>("WeatherLog", WeatherLogSchema);