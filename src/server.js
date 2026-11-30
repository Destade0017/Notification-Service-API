import "dotenv/config";
import { connnectDB } from "./config/db.js";
import app from "./app.js";
import "./workers/email.worker.js"

const PORT = process.env.PORT || 4001;

connnectDB()
.then(() => {
    app.listen(PORT, () => {
        console.log(`Server is running on http://localhost:${PORT}`)
    })
})
.catch((error) => {
    console.log(error.message)
});