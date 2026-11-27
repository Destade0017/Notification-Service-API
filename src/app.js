import express from "express";
import { errorHandler } from "./middlewares/error.middleware.js";

const app = express();

//middlewares
app.use(express.json())

app.get("/", (req, res) => {
    res.send("API is running!!!")
})

//health check route
app.get("/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "App is healthy and running!",
        timestamps: new Date()
    })
})

app.use(errorHandler);

export default app;