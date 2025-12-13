
# Week 2 — BeTchified Node.js & Express Server

This repository contains a simple Node.js/Express server built as part of Week 2 backend development exercises. The project demonstrates how to create a basic server, serve static HTML, parse form and JSON bodies, and create simple routes including GET and POST endpoints.

---

## 🚀 Project Overview

This small project is designed to reinforce the fundamentals of building a backend with Node.js and Express: creating a server, serving static files, handling routes, and working with environment variables.

The server exposes the following endpoints:
- `GET /` — Serves the `index.html` page from the `static/` folder
- `POST /user` — Accepts a form or JSON body with `userName` and `userEmail` and returns a success message
- `GET /user/search?userId=<id>` — Returns a sample user profile for a query parameter `userId` (IDs 1–10)

---

## 📁 Folder Structure

```
week2/
├─ app.js            # Main application entry (Express server)
├─ package.json      # Project metadata and scripts
├─ README.md         # Project documentation
└─ static/
	└─ index.html     # Demo HTML to submit/search users
```

### Files in root
- `app.js` — Sets up the Express app, middleware, routes, and starts the server. The app demonstrates how to use `express.static` to serve static files and `res.sendFile()` for a single HTML page.
- `package.json` — Includes scripts and dependencies for the project. Use `npm run dev` or `npm start` to run the server with nodemon.

### Static content
- `static/index.html` contains a simple HTML page with a form to submit user details (POST /user) and a form to search users by ID (GET /user/search). This demonstrates how the server serves and interacts with a static page.

---

## 🧰 Tech Stack

- Node.js — JavaScript runtime
- Express — Minimal and flexible Node.js web framework
- dotenv — Load environment variables from a `.env` file
- nodemon — Development hot-reloader (restarts server on file changes)
- body-parser — Included in dependencies but Express has built-in body parsing (the dependency can be removed if using only Express 4.16+ built-in parsers)

---

## 💡 What I learned

This project helped you gain hands-on experience with many core backend concepts:

- Working with Node.js and Express to create a server and define routes
- Serving static files with `express.static()` and returning a file using `res.sendFile()`
- Parsing incoming request bodies with `express.urlencoded()` and `express.json()`
- Creating and handling GET, POST routes and building a basic API for user search
- Using query parameters (e.g., `req.query.userId`) and form fields (e.g., `req.body.userName`)
- Using environment variables via `.env` in combination with the `dotenv` package
- Basic validation on the server-side and returning proper HTTP status codes
- Running a server with `nodemon` for faster iterative development

---

## 🔧 Setup & Usage

1. Clone the repo and install dependencies:

```bash
git clone <repo-url>
cd week2
npm install
```

2. Create a `.env` file in the project root and set the `PORT` variable (optional):

```
PORT=3000
```

3. Start the application in development mode:

```bash
npm run dev
# or
npm start
```

4. Open your browser at `http://localhost:<PORT>` (default: 3000 if set) and interact with the form in `static/index.html`.

### Using curl (examples)

Retrieve user with ID 1:
```bash
curl "http://localhost:3000/user/search?userId=1"
```

Submit user data (as form-encoded):
```bash
curl -X POST -d "userName=John&userEmail=john@example.com" http://localhost:3000/user
```

Submit JSON body request:
```bash
curl -X POST -H "Content-Type: application/json" -d '{"userName":"Jane","userEmail":"jane@example.com"}' http://localhost:3000/user
```

---

## ✅ Enhancements & Next Steps

- Move routes into separate files (route organization) and use `express.Router()` for modularization
- Add better validation (e.g., use `Joi` or `express-validator`) and sanitization for input
- Add unit/integration tests for endpoints
- Add proper error handling middleware for a consistent API response shape
- Add a README contribution guide and test scripts when building larger projects

---

## 📝 License & Contributing

This is a learning project — feel free to use and adapt. If you’d like to contribute, open a Pull Request or create issues for suggested changes.

---

If you want me to expand this with automated tests, Docker support, or split the server into modules using routers and controllers, tell me what you’d like to add next and I’ll update the repository.

