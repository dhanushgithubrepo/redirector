Production URL Shortener & Analytics API
A clean, production‑style backend service that lets users register, create short URLs, and view basic click analytics. Built with Node.js, Express, MongoDB, and JWT authentication. Designed with a modular structure (models, controllers, middleware) and security best practices (Helmet, rate limiting, centralized error handling).

Features
User accounts – Register / login with JWT.
Authenticated link creation – Only logged‑in users can create short URLs; each link is tied to a userId.
Redirects – GET /:shortId redirects to the original URL.
Click analytics – Every redirect logs timestamp, IP, and user‑agent; GET /api/analytics/:shortId returns totals and recent clicks.
User link list – GET /api/links returns all links for the authenticated user, with click counts.
Security – Helmet for security headers, rate limiting (global + stricter for auth), and a centralized error handler.
Modular architecture – Separate concerns: server, config/db, models, controllers, routes, middleware.
Tech Stack
Runtime: Node.js 20+
Framework: Express.js
Database: MongoDB (Mongoose)
Auth: JWT (jsonwebtoken) + bcryptjs
Security: Helmet, express-rate-limit
Dev: Nodemon, dotenv
