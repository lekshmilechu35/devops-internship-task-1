const http = require('http');

const PORT = 3000;

const server = http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/html' });

    res.end(`
        <h1>Welcome to My DevOps CI/CD Project!</h1>
        <p>Node.js application is running successfully.</p>
        <p>Automated using GitHub Actions and Docker.</p>
    `);
});

server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});