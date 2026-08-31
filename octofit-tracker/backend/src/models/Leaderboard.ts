import mongoose, { Schema, Document } from 'mongoose';

interface ILeaderboard extends Document {
  userId: mongoose.Types.ObjectId;
  teamId: mongoose.Types.ObjectId;
  score: number; // based on activities
  rank: number;
  totalActivities: number;
  updatedAt: Date;
}

const leaderboardSchema = new Schema<ILeaderboard>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    teamId: { type: Schema.Types.ObjectId, ref: 'Team', required: true },
    score: { type: Number, default: 0 },
    rank: { type: Number },
    totalActivities: { type: Number, default: 0 },
  },
  { timestamps: true }
);

const Leaderboard = mongoose.model<ILeaderboard>('Leaderboard', leaderboardSchema);
export default Leaderboard;
