import express from "express";
import dotenv from "dotenv";
import databaseConnection from "./utills/db.js";
import cloudinary from "cloudinary";
import cors from "cors";
import userRoutes from "./routes/user.js";
import productRoutes from "./routes/product.js";
import orderRoutes from "./routes/order.js";
// read .env file into process.env
dotenv.config();

cloudinary.v2.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDIANRY_API_SECRET,
});

const app = express();
app.use(express.json());
app.use(cors());
const PORT = process.env.PORT || 3000; // default if not set

console.log("PORT from environment:", PORT);

app.use("/api", userRoutes);
app.use("/api", productRoutes);
app.use("/api", orderRoutes);

app.listen(PORT, () => {
  console.log("server is running on", PORT);
  databaseConnection();
});
