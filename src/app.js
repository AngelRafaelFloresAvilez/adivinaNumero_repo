import express from "express";
import cors from "cors";
import PartidasRouter from "./service/PartidasService.js";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Api de adivinanzas");
});

app.use("/partidas", PartidasRouter);

export default app;