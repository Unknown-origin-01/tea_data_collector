require("dotenv").config();

const express = require("express");
const cors = require("cors");

// Initialize Database
require("./database/database");

const sampleRoutes = require("./routes/sampleRoutes");

const app = express();

app.use(cors());
app.use(express.json());

// Serve Uploaded Images
app.use("/uploads", express.static("uploads"));
app.use("/api/samples", sampleRoutes);

// Health Check
app.get("/", (req, res) => {

    res.status(200).json({

        success: true,

        message: "Tea Data Collection Backend Running"

    });

});

module.exports = app;