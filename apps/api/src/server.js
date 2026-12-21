import express from "express";
import colors from "colors";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import ConnectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import productRoutes from "./routes/productRoutes.js";
import categoryRoutes from "./routes/categoryRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";
import cors from "cors";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const uploadsDir = path.resolve(__dirname, "../uploads");

dotenv.config({ path: path.resolve(__dirname, "../.env") });

// Stop early if a required setting is missing.
const requiredEnv = ["Mongo_URL", "JWT_SECRET"];
const missingEnv = requiredEnv.filter((name) => !process.env[name]);
if (missingEnv.length > 0) {
  console.error(`Missing environment variables: ${missingEnv.join(", ")}`);
  process.exit(1);
}

const app = express();

// Browser origins that may call this API.
const allowedOrigins = [
  "https://trendsora.netlify.app",
  ...(process.env.CLIENT_URL ? process.env.CLIENT_URL.split(",").map((o) => o.trim()) : []),
  ...(process.env.NODE_ENV !== "production" ? ["http://localhost:5173"] : []),
];

app.use(
  cors({
    origin: (origin, cb) => {
      if (!origin || allowedOrigins.includes(origin)) return cb(null, true);
      cb(null, false);
    },
  })
);
app.use(express.json({ limit: "1mb" }));
app.disable("x-powered-by");

// Saved product images. Kept for images uploaded before Blob storage.
app.get("/uploads/:filename", (req, res, next) => {
  const filename = path.basename(req.params.filename);
  if (filename !== req.params.filename) {
    return res.status(400).end();
  }
  res.sendFile(path.join(uploadsDir, filename), (err) => {
    if (err) next();
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/product", productRoutes);
app.use("/api/category", categoryRoutes);
app.use("/api/order", orderRoutes);

app.get("/", (req, res) => {
  res.send({
    message: "MERN PROJECT",
  });
});

app.use((req, res) => {
  res.status(404).json({ success: false, message: "Route not found" });
});

// Return clear errors for upload issues and hide details in production.
app.use((err, req, res, next) => {
  if (err?.code === "LIMIT_FILE_SIZE") {
    return res.status(400).json({ success: false, message: "Image must be 4 MB or smaller" });
  }
  if (err?.message === "Only image files are allowed") {
    return res.status(400).json({ success: false, message: err.message });
  }
  console.error(err);
  res.status(500).json({ success: false, message: "Server error" });
});

const PORT = process.env.PORT || 5000;

const start = async () => {
  try {
    await ConnectDB();
    app.listen(PORT, () => {
      console.log(`server is running on ${PORT}`.bgYellow.white);
    });
  } catch (error) {
    console.error(`Failed to start server: ${error.message}`);
    process.exit(1);
  }
};

start();
