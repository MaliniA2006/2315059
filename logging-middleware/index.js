const express = require("express");
const Log = require("./logger");

const app = express();

app.get("/", async (req, res) => {
    await Log("backend", "info", "middleware", "Server started");
    res.send("Logging Middleware Running");
});

app.listen(3001, () => {
    console.log("Server running on port 3001");
});