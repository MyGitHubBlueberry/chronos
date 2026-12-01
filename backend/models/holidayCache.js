import mongoose from 'mongoose';
import ModelNames from './modelNames.js';
const { Schema } = mongoose;

const holidayCacheSchema = new Schema({
    country_code: { type: String, required: true },
    year: { type: Number, required: true },
    holidays: [{
        date: { type: Date, required: true },
        name: { type: String, required: true },
        weekday: { type: String, required: true }
    }],
    fetched_at: { type: Date, default: Date.now },
});

holidayCacheSchema.index({ country_code: 1, year: 1 }, { unique: true });

export default mongoose.model(ModelNames.HolidayCashe, holidayCacheSchema);
