import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: true,
      min: 3,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
    },
    savedLists: [
      {
        tmdbId: {
          type: String,
          required: true,
        },
        title: {
          type: String,
          required: true,
        },
        poster_path: {
          type: String,
          required: true,
        },
        media_type: {
          type: String,
          required: true,
        },
      },
    ],
  },
  { timestamps: true }
);

export default mongoose.model("User", userSchema);
