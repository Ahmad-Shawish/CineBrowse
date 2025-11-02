import "dotenv/config";
import express from "express";
import cookieParser from "cookie-parser";
import mongoose from "mongoose";
import cors from "cors";

import authRoutes from "./routes/auth.js";
import listRoutes from "./routes/list.js";
// import movieRoutes from "./routes/movies.js";
// import tvRoutes from "./routes/tv.js";

const app = express();

app.use(express.json());
app.use(cookieParser());

app.use(cors());

mongoose
  .connect(process.env.MONGO)
  .then(() => {
    console.log("Connected to MongoDB");
  })
  .catch((error) => {
    console.log(error);
  });

app.use("/api/auth", authRoutes);
app.use("/api/list", listRoutes);
// app.use("/api/movies", movieRoutes);
// app.use("/api/tv", tvRoutes);

app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});
