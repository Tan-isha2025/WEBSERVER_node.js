// Import required modules
const http = require("http");
const fs = require("fs");
const path = require("path");

// Define port
const PORT = 3000;

// Function to serve HTML files
const serveFile = (filePath, res, statusCode = 200) => {
    fs.readFile(filePath, (err, data) => {
        if (err) {
            res.writeHead(500, { "Content-Type": "text/plain" });
            res.end("Internal Server Error");
        } else {
            res.writeHead(statusCode, { "Content-Type": "text/html" });
            res.end(data);
        }
    });
};

// Create server
const server = http.createServer((req, res) => {

    // Route handling
    if (req.url === "/" || req.url === "/home") {
        serveFile(path.join(__dirname, "pages", "home.html"), res);

    } else if (req.url === "/about") {
        serveFile(path.join(__dirname, "pages", "about.html"), res);

    } else if (req.url === "/contact") {
        serveFile(path.join(__dirname, "pages", "contact.html"), res);

    } else if (req.url === "/services") {
        serveFile(path.join(__dirname, "pages", "services.html"), res);

    } 
    // Serve CSS file
    else if (req.url === "/style.css") {
        fs.readFile(path.join(__dirname, "public", "style.css"), (err, data) => {
            if (err) {
                res.writeHead(404, { "Content-Type": "text/plain" });
                res.end("CSS File Not Found");
            } else {
                res.writeHead(200, { "Content-Type": "text/css" });
                res.end(data);
            }
        });
    } 
    
    // Handle invalid routes
    else {
        serveFile(path.join(__dirname, "pages", "404.html"), res, 404);
    }
});

// Start server
server.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});