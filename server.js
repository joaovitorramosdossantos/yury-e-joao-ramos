const http = require('http');
const fs = require('fs');
const path = require('path');
const url = require('url');

const PORT = 3000;


function serveHTML(res, filePath) {
    fs.readFile(filePath, (err, data) => {
        if (err) {
            res.writeHead(404, { 'Content-Type': 'text/plain' });
            res.end('404 - Página não encontrada');
        } else {
            res.writeHead(200, { 'Content-Type': 'text/html' });
            res.end(data);
        }
    });
}


const server = http.createServer((req, res) => {
    const parsedUrl = url.parse(req.url, true);
    const pathname = parsedUrl.pathname;

  
    if (pathname === '/' || pathname === '/index') {
        serveHTML(res, path.join(__dirname, 'public', 'index.html'));
    } else if (pathname === '/pagina-1') {
        serveHTML(res, path.join(__dirname, 'public', 'pagina-1.html'));
    } else if (pathname === '/pagina-2') {
        serveHTML(res, path.join(__dirname, 'public', 'pagina-2.html'));
    } else if (pathname === '/pagina-3') {
        serveHTML(res, path.join(__dirname, 'public', 'pagina-3.html'));
    } else if (pathname === '/pagina-4') {
        serveHTML(res, path.join(__dirname, 'public', 'pagina-4.html'));
    } else if (pathname === '/pagina-5') {
        serveHTML(res, path.join(__dirname, 'public', 'pagina-5.html'));
    } else {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end('404 - Página não encontrada');
    }
});


server.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});