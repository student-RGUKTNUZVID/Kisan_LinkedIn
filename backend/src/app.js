const express = require("express");
const cors = require("cors");
// const authRoutes = require("./routes/authRoutes");
const { PORT } = require("../config");
const connectDB = require("./db");
const farmerWorkRouter = require("../routes/farmerWork.routes");
const otpRouter = require("../routes/otpRoutes"); // Add this line

//connect to database
connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
// app.use("/api/auth", authRoutes);
app.use("/api/farmerWork", farmerWorkRouter);
app.use("/api/otp", otpRouter); // Add this line

// Start server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});