import mongoose, { Schema, Document } from 'mongoose';

interface IWorkout extends Document {
  userId: mongoose.Types.ObjectId;
  title: string;
  description: string;
  type: string; // e.g., 'cardio', 'strength', 'flexibility'
  difficulty: string; // 'easy', 'medium', 'hard'
  duration: number; // in minutes
  instructions: string[];
  createdAt: Date;
  updatedAt: Date;
}

const workoutSchema = new Schema<IWorkout>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    title: { type: String, required: true },
    description: { type: String },
    type: { type: String, required: true }, // cardio, strength, flexibility
    difficulty: { type: String, required: true }, // easy, medium, hard
    duration: { type: Number, required: true }, // in minutes
    instructions: [{ type: String }],
  },
  { timestamps: true }
);

const Workout = mongoose.model<IWorkout>('Workout', workoutSchema);
export default Workout;
