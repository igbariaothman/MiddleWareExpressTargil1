//עותמאן אגבאריה 327809190
//214626913 אחמד חבשי
const express = require("express");
const app = express();
const port = 3000;

// Middleware 1
function hello1(req, res, next) {
  console.log("Hello1");
  next(); // move to next middleware
}

// Middleware 2
function hello2(req, res, next) {
  console.log("Hello2");
  next(); // move to next middleware
}

// This middleware runs only for /users routes
app.use("/users", hello1, hello2, (req, res) => {
  res.send(`
    <html>
      <body>
        <h1>Users Area</h1>
        <p>This page is for all /users routes</p>
      </body>
    </html>
  `);
});

// This middleware runs for all other routes
app.use(hello1, hello2, (req, res) => {
  res.send(`
    <html>
      <body>
        <h1>General Page</h1>
        <p>This is NOT a users route</p>
      </body>
    </html>
  `);
});

// Start the server
app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});