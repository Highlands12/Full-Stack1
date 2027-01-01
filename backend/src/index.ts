import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import apiRoutes from "./routes/api";

dotenv.config();

const app = express();

//config cors 
app.use(cors());

app.use(express.json());

app.get("/", (req, res) => {
    res.json({
        message: "Backend Task Manager is running!"
    });
});

app.use("/api/v1", apiRoutes);

const PORT = process.env.PORT || 8080;

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});