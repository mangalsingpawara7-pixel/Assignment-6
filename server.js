// Import the built-in http module
const http = require('http');

// Import the custom router module
const router = require('./router');

// Define the port number the server will listen on
const PORT = 3000;

// Create an HTTP server
const server = http.createServer((req, res) => {
    // Log the incoming request method and URL
    console.log(`${req.method} request for ${req.url}`);

    // Pass the request and response objects to the router function
    router(req, res);
});

// Start the server and listen on the specified port
server.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});