import rateLimit from "express-rate-limit";

export const apiLimiter = rateLimit({
    windowMs: 5 * 60 * 1000, // 5 minutes
    limit: 5, // max 100 requests per IP per window
    message: {
        message: "Too many requests, please try again later.",
    },
});
