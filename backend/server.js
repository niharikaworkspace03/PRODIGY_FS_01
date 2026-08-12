const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

require("dotenv").config();

const authRoutes = require("./routes/auth");
const authMiddleware = require("./middleware/authMiddleware");

const app = express();

const PORT = process.env.PORT || 5000;


// ==========================================
// MIDDLEWARE
// ==========================================

app.use(cors());

app.use(express.json());


// ==========================================
// AUTH ROUTES
// ==========================================

app.use("/api/auth", authRoutes);


// ==========================================
// HOME / TEST ROUTE
// ==========================================

app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "🚀 Secure User Authentication Server is Running!"
    });
});


// ==========================================
// DASHBOARD ROUTE
// ==========================================

app.get(
    "/api/dashboard",
    authMiddleware,
    async (req, res) => {

        try {

            res.json({
                success: true,
                message: "Dashboard data loaded successfully",

                user: {
                    id: req.user.id,
                    name: req.user.name,
                    email: req.user.email
                }
            });

        } catch (error) {

            console.error(
                "❌ Dashboard Error:",
                error.message
            );

            res.status(500).json({
                success: false,
                message: "Could not load dashboard"
            });
        }
    }
);


// ==========================================
// MONGODB CONNECTION
// ==========================================

mongoose
    .connect(process.env.MONGODB_URI)
    .then(() => {

        console.log(
            "✅ MongoDB Connected Successfully"
        );

    })
    .catch((error) => {

        console.error(
            "❌ MongoDB Connection Error:",
            error.message
        );

    });


// ==========================================
// START SERVER
// ==========================================

app.listen(PORT, () => {

    console.log(
        `🚀 Server running on http://localhost:${PORT}`
    );

});