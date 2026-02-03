# Production URL Shortener & Analytics API

A clean, production‑style backend service that allows users to register, create short URLs, and view basic click analytics. Built with Node.js, Express, MongoDB, and JWT authentication, following a modular and scalable architecture with security best practices.

---

## Overview

This project implements a multi‑user URL shortening service where authenticated users can manage their own links and track usage. It is designed to be simple to run locally while remaining extensible enough for future SaaS‑level features.

---

## Features

* **User Authentication**
  Secure user registration and login using JWT and hashed passwords.

* **Authenticated URL Creation**
  Only logged‑in users can create short URLs. Each link is associated with a specific user.

* **URL Redirection**
  Short URLs redirect seamlessly to their original destinations.

* **Click Analytics**
  Each redirect records metadata such as timestamp, IP address, and user agent. Analytics endpoints provide total clicks and recent activity.

* **User Link Management**
  Authenticated users can retrieve a list of all their created links along with click counts.

* **Security & Reliability**

  * HTTP security headers with Helmet
  * Rate limiting (global and stricter limits for authentication routes)
  * Centralized error handling

* **Modular Architecture**
  Clear separation of concerns using controllers, routes, models, and middleware.

---

## Tech Stack

* **Runtime**: Node.js 20+
* **Framework**: Express.js
* **Database**: MongoDB with Mongoose
* **Authentication**: JWT (`jsonwebtoken`) and `bcryptjs`
* **Security**: Helmet, express‑rate‑limit
* **Development Tools**: Nodemon, dotenv

---

## Getting Started

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd urlshortner
npm install
```

### 2. Environment Configuration

Create a `.env` file in the root directory:

```env
PORT=3000
MONGO_URI=mongodb+srv://user:pass@cluster.mongodb.net/urlshortner
JWT_SECRET=your_super_secret_key
JWT_EXPIRES_IN=15m
```

### 3. Run the Server

```bash
npm run dev
```

### 4. Health Check

```bash
http :3000/health
```

---

## API Endpoints

| Method | Endpoint                  | Auth Required | Description                               |
| ------ | ------------------------- | ------------- | ----------------------------------------- |
| POST   | `/api/auth/register`      | No            | Register a new user                       |
| POST   | `/api/auth/login`         | No            | Authenticate and receive JWT              |
| POST   | `/shorten`                | Yes           | Create a short URL                        |
| GET    | `/:shortId`               | No            | Redirect to original URL                  |
| GET    | `/api/links`              | Yes           | Retrieve all links for the logged‑in user |
| GET    | `/api/analytics/:shortId` | Yes           | View analytics for a specific link        |

---

## Example Usage

```bash
# Register a user
http POST :3000/api/auth/register email=you@example.com password=secret123

# Login and obtain JWT
http POST :3000/api/auth/login email=you@example.com password=secret123

# Create a short URL
http POST :3000/shorten \
  "Authorization: Bearer <token>" \
  url=https://example.com

# Redirect using shortId
http --follow :3000/<shortId>

# View analytics
http GET :3000/api/analytics/<shortId> \
  "Authorization: Bearer <token>"
```

---

## Project Structure

```
src/
  app.js               # Express app configuration and middleware
  server.js            # Server bootstrap and database connection
  config/
    db.js              # MongoDB connection logic
  models/
    User.js
    Link.js
  controllers/
    auth.controller.js
    link.controller.js
  middleware/
    auth.js            # JWT authentication middleware
    errorHandler.js    # Centralized error handling
  routes/
    auth.routes.js
    link.routes.js
```

---

## Future Enhancements

* Frontend dashboard for link and analytics visualization
* Advanced analytics (geo‑location, device and browser breakdown)
* Custom and vanity URLs
* Usage limits and rate plans per user
* Redis caching for high‑traffic redirects
* Cloud deployment with custom domains

---

## License

Open source — free to use for learning, experimentation, and extension.
