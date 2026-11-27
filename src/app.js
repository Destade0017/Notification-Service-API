import express from "express";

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

export default app;