import dotenv from "dotenv"
dotenv.config()

import express from "express";
import mongoose from "mongoose";
import router from "./authRouter.js";

const app = express()
app.use(express.json())

app.use("/api", router)

async function start(){
    try{
        const PORT = process.env.PORT || 5000
        const DB_URL = process.env.DB_URL

        await mongoose.connect(DB_URL)
        console.log("MongoDB подключена")

        app.listen(PORT, () => {
            console.log(`Сервер запущен на http://localhost:${PORT}`)
        })

    }catch(e){
        throw new Error(e)
    }
}

start()