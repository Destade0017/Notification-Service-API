import express from "express";

const app = express();

//middlewares
app.use(express.json())

app.get("/", (req, res) => {
    res.send("API is running!!!")
})
export default app;