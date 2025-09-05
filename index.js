const express = require("express");
require("dotenv").config();
const app = express();
const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");

// connect to database
const db = require("./config/dbConnect");

// middleware
app.use(express.json());

// test route
app.use('/api', authRoutes);
app.use('/api/users', userRoutes);

// start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
