# HostIQ - Property Management Platform Backend

A modular RESTful backend API designed for property management and short-term rental operations[cite: 4, 5].

---

## Status

Backend API is configured and operational[cite: 4, 5]. Frontend client integration is currently in progress.

---

## Overview

HostIQ provides a scalable, service-oriented backend architecture engineered to manage property listings, bookings, user roles, and core administrative workflows[cite: 4, 5]. Built on Node.js and Express, the application enforces a strict separation of concerns utilizing dedicated controllers, services, middleware, and database models[cite: 5].

---

## Key Architectural Highlights

- Modular MVC Architecture: Clear decoupling between business logic (services), HTTP request handling (controllers), and database schemas (models)[cite: 5].
- Centralized Middleware: Custom pipeline handling for request authentication, input validation, and global error management[cite: 5].
- Environment Configuration: Centralized database and server configuration modules[cite: 5].
- RESTful Routing: Structured routing layer for modular resource handling[cite: 5].

---

## Tech Stack

- Runtime: Node.js[cite: 4]
- Framework: Express.js[cite: 4]
- Language: JavaScript (ES6+)[cite: 4]
- Architecture: Service-Layer Pattern (Controllers, Services, Routes, Models)[cite: 5]

---

## Project Structure

HostIQ/
├── src/
│   ├── config/         # Database connection and environment configurations[cite: 5]
│   ├── controllers/    # HTTP request and response handlers[cite: 5]
│   ├── middleware/     # Authentication, validation, and error middlewares[cite: 5]
│   ├── models/         # Database schemas and data definitions[cite: 5]
│   ├── routes/         # API endpoint declarations and route handlers[cite: 5]
│   ├── services/       # Core business logic and database operations[cite: 5]
│   └── app.js          # Express app initialization and middleware registration[cite: 5]
├── .gitignore
├── package.json        # Dependencies and application scripts[cite: 4]
├── server.js           # Server entry point and port listener[cite: 4]
└── README.md

---

## Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn
- MongoDB instance (local or MongoDB Atlas)

### Installation

1. Clone the repository:
   git clone https://github.com/Usman1487/HostIQ-.git[cite: 4]
   cd HostIQ-[cite: 4]

2. Install dependencies:
   npm install[cite: 4]

3. Environment Setup:
   Create a .env file in the root directory and define the following variables:
   PORT=5000
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret_key

4. Run the server:
   npm start

The server will initialize via server.js and listen on the configured port[cite: 4].

---

## Author

- GitHub: @Usman1487[cite: 4]

---

## License

This project is licensed under the MIT License.
