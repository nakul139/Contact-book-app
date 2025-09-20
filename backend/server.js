import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDb from "./config/db.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 8000;

// Import routes
import contactRoutes from "./routes/contactRoutes.js";

app.use("/api/contacts", contactRoutes);

connectDb()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server listen at http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.log("MongoDB connection error:", err);
    process.exit(1);
  });
