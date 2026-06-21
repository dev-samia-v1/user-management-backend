const express = require('express');
const cors = require('cors');
const router = require('./src/routes/api');

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// API Routes Base Path
app.use("/api/v1", router);

// Undefined Route Handling (For safety)
app.use('*', (req, res) => {
    res.status(404).json({ status: "fail", data: "Not Found" });
});

module.exports = app;