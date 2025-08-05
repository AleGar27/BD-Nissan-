import cors from "cors";
import mongoose from "mongoose";
import dotenv from "dotenv";
import express from "express";
import { error } from "console";
import { test } from "./backend/controllers/empleados.controllers.js";

dotenv.config();
mongoose.connect(process.env.urlBD)
.then(()=>{
    console.log("Funciona la base de datos")
})
.catch((error)=>{
    console.log("Algo fallo en la base",error)
})

const app = express();
app.use(cors())
app.listen(4000,()=> {
    console.log("se escucha el servidor")
})

test()