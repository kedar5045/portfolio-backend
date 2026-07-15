import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import contactRoutes from "./Routes/contactRoutes.js";

dotenv.config();
console.log("EMAIL_USER =", process.env.EMAIL_USER);
console.log("EMAIL_PASS =", process.env.EMAIL_PASS);
connectDB();

const app=express();

const PORT = process.env.PORT || 5000;

app.use(cors());

app.use(express.json());
app.use("/api/contact", contactRoutes);

app.get("/", (req, res) => {
    res.send("Portfolio Backend Running...");
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
