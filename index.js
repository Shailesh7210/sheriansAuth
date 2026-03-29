import express from "express";
import morgan from "morgan";
import connectDB from "./src/config/db.js";
import dns from 'dns';
import authRouter from "./src/routes/auth.route.js";

dns.setServers(["8.8.8.8", "8.8.4.4"]);
const app = express();
app.use(express.json());
app.use(morgan("dev"));


app.use('/api/auth', authRouter)



app.listen(3080,()=>{
    console.log("server is running on port 3080")
})
connectDB();