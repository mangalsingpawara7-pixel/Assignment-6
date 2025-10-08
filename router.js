// Import the file system and path modules
const fs = require('fs');
const path = require('path');

/**
 * Helper function to serve a static file (HTML/CSS)
 * @param {http.ServerResponse} res - Response object
 * @param {string} filepath - Path to the file to be served 
 * @param {string} contentType - MIME type of the file
 * @param {number} statusCode - HTTP status code
 */

function serveStaticFile(res, filepath, contentType, statusCode) {
    // Read the file asynchronously
    fs.readFile(filepath, (err, content) => {
        if (err) {
            // Handle server error
            res.writeHead(500);
            res.end("Server Error");
        } else {
            // Serve the file with proper headers
            res.writeHead(Number(statusCode) || 200, { 'Content-Type': contentType });
            res.end(content);
        }
    });
}

/**
 * Routing function to handle different URL paths
 * @param {http.IncomingMessage} req - Request object
 * @param {http.ServerResponse} res - Response object
 */
function router(req, res) {
    const url = req.url;

    // Route: Home Page
    if (url === '/' || url === '/home') {
        serveStaticFile(res, './pages/home.html', 'text/html', 200);

        // Route: About Page
    } else if (url === '/about') {
        serveStaticFile(res, './pages/about.html', 'text/html', 200);

        // Route: Contact Page
    } else if (url === '/contact') {
        serveStaticFile(res, './pages/contact.html', 'text/html', 200);

        // Serve CSS file
    } else if (url === '/style.css') {
        serveStaticFile(res, '/public/style.css', 'text/html', 200);

        // Handle 404 - Page Not Found 
    } else {
        serveStaticFile(res, './pages/404.html', 404);
    }
}


// Export the router function to be used in server.js
module.exports = router;