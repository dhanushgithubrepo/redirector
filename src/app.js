const express = require("express");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");

const linkRouter = require("./routes/link.routes");
const authRouter = require("./routes/auth.route");
const errorHandler = require("./middleware/errorHandler");

const app = express();

// Security headers
app.use(helmet());

// JSON body parsing
app.use(express.json());

// Global rate limiter: 100 requests / 15 minutes per IP
const globalLimiter = rateLimit({
	windowMs: 15 * 60 * 1000,
	max: 100,
	standardHeaders: true,
	legacyHeaders: false,
});
app.use(globalLimiter);

// Health check
app.get("/health", (req, res) => {
	return res.json({ status: "ok", uptime: process.uptime() });
});

// Stricter rate limit for auth routes
const authLimiter = rateLimit({
	windowMs: 15 * 60 * 1000,
	max: 20,
	message: { error: "Too many auth requests, please try again later" },
});
app.use("/api/auth", authLimiter, authRouter);

// Link routes (shorten, redirect, analytics, links list)
app.use("/", linkRouter);

// Centralized error handler (last middleware)
app.use(errorHandler);

module.exports = app;
