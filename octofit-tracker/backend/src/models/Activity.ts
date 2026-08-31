import mongoose, { Schema, Document } from 'mongoose';

interface IActivity extends Document {
  userId: mongoose.Types.ObjectId;
  activityType: string;
  duration: number; // in minutes
  distance?: number; // in km
  calories?: number;
  date: Date;
  createdAt: Date;
  updatedAt: Date;
}

const activitySchema = new Schema<IActivity>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    activityType: { type: String, required: true }, // e.g., 'running', 'cycling', 'swimming'
    duration: { type: Number, required: true }, // in minutes
    distance: { type: Number }, // in km
    calories: { type: Number },
    date: { type: Date, required: true },
  },
  { timestamps: true }
);

const Activity = mongoose.model<IActivity>('Activity', activitySchema);
export default Activity;
