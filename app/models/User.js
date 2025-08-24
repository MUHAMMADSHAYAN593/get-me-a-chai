import mongoose from "mongoose";

const { Schema, model, models } = mongoose;

const UserSchema = new Schema(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
    },
    name: {
      type: String,
      trim: true,
    },
    username: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    profilepic: {
      type: String,
    },
    coverpic: {
      type: String,
      default:
        "https://c10.patreonusercontent.com/4/patreon-media/p/campaign/4842667/452146dcfeb04f38853368f554aadde1/eyJ3Ijo2MjAsIndlIjoxfQ%3D%3D/18.gif?token-hash=t5dq-t9ssGEi8lA1qizOewYUV9XEUA5-WZclJDhOr1c%3D&token-time=1756944000", 
    },
    creditedAt: {
        type: Date, default: Date.now
    },
    updatedAt: {
        type: Date, default: Date.now
    }
  },
  { timestamps: true }
);

// Prevent model overwrite issue in Next.js
const User = models.User || model("User", UserSchema);

export default mongoose.models.User || User;
