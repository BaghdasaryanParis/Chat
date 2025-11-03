import express from "express";
import cors from "cors";
import router from "./router";
import { AppDataSource } from "./src/data-source";

const PORT = process.env.PORT || 4000;
const app = express();

// ✅ Middleware
app.use(express.json());
app.use("/api", router);
app.use(
    cors({
        origin: ["http://localhost:3000", "http://192.168.0.133:3000"],
        methods: ["GET", "POST", "PUT", "DELETE"],
        allowedHeaders: ["Content-Type"],
    })
);



// ✅ Start app after DB initialization
async function startApp() {
    try {
        await AppDataSource.initialize();
        console.log("✅ Database connection established");

        app.listen(PORT, () => {
            console.log(`🚀 Server running on http://localhost:${PORT}`);
        });
    } catch (error) {
        console.error("❌ Error during app startup:", error);
    }
}

startApp();
