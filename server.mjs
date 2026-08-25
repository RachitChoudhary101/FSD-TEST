// College Website Server
// Using Node.js HTTP module with ES6 import syntax

import http from 'http';

// simple style used on every page
const style = `
  <style>
    body {
      font-family: Arial, sans-serif;
      margin: 0;
      padding: 0;
      background: #f4f6f8;
      color: #333;
    }
    nav {
      background: #2c3e50;
      padding: 15px 30px;
    }
    nav a {
      color: white;
      margin-right: 20px;
      text-decoration: none;
      font-weight: bold;
    }
    nav a:hover {
      color: #3498db;
    }
    .container {
      max-width: 600px;
      margin: 50px auto;
      background: white;
      padding: 30px;
      border-radius: 8px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
      text-align: center;
    }
    h1 {
      color: #2c3e50;
    }
    p {
      font-size: 16px;
      line-height: 1.5;
    }
    a.back {
      display: inline-block;
      margin-top: 15px;
      color: #2980b9;
      text-decoration: none;
      font-weight: bold;
    }
  </style>
`;

const navbar = `
  <nav>
    <a href="/">Main</a>
    <a href="/home">Home</a>
    <a href="/about">About</a>
  </nav>
`;

const server = http.createServer((req, res) => {

  // route: /
  if (req.url === '/') {
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end(`
      ${style}
      ${navbar}
      <div class="container">
        <h1>Welcome to My College</h1>
        <p>This is the official website of our college.</p>
      </div>
    `);
  }

  // route: /home
  else if (req.url === '/home') {
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end(`
      ${style}
      ${navbar}
      <div class="container">
        <h1>Home Page</h1>
        <p>This is the home page of the college website.</p>
      </div>
    `);
  }

  // route: /about
  else if (req.url === '/about') {
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end(`
      ${style}
      ${navbar}
      <div class="container">
        <h1>About Computer Science Department</h1>
        <p>The CS Department offers courses in programming, AI, and web development.</p>
      </div>
    `);
  }

  // any other route -> 404
  else {
    res.writeHead(404, { 'Content-Type': 'text/html' });
    res.end(`
      ${style}
      ${navbar}
      <div class="container">
        <h1>404 - Page Not Found</h1>
        <p>Sorry, the page you requested does not exist.</p>
        <a class="back" href="/">Go back to Main Page</a>
      </div>
    `);
  }

});

// run server on port 3000
server.listen(3000, () => {
  console.log('Server running at http://localhost:3000');
});
