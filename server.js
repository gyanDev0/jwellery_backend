require('dotenv').config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const loggerMiddleware = require("./middlewares/logger");

const orderRoutes = require("./routes/orderRoutes");
const collectionRoutes = require("./routes/collectionRoutes");

// Connect to database
connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ limit: '10mb', extended: true }));
app.use(loggerMiddleware);

// Routes
app.use("/api/orders", orderRoutes);
app.use("/api/collections", collectionRoutes);

app.get("/", (req, res) => {
    res.send("Backend Running");
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port http://localhost:${PORT}`);
});