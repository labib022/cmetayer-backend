import express from "express";
import cors from "cors";
import authRoutes from "./routes/authRoutes.js";
import cmsRoutes from "./routes/cmsRoutes.js";

const app = express();

app.use(cors({
  origin: "http://localhost:5173",
  credentials: true,
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/uploads", express.static("uploads")); 

app.get("/health", (req, res) => {
  res.json({ status: "ok", message: "Server is running ✅" });
});

app.use("/", authRoutes);
app.use("/", cmsRoutes);

app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

export default app;