import express from "express";
import { sum } from "./sum.js";
const app = express();
const PORT = 8080;

 
app.get("/", (req, res) => {
    res.send("server is running");
})

app.get("/sum/:a/:b", (req, res) => {
    const { a, b } = req.params;

    res.send(sum(parseInt(a), parseInt(b)));
})
app.listen(PORT, () => {
    console.log("Server is running successfully")
})