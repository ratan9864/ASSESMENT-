const http = require('http');
const hostname = 'localhost';
const port = 5000;
const server = http.createServer((req, res) => {
  if (req.url === '/user' && req.method === 'GET') {
    res.statusCode = 200;
    res.setHeader('Content-Type', 'application/json');
    const user = {
      name: 'Amit',
      age: 25
    };
    res.end(JSON.stringify(user));
  } else {
    res.statusCode = 404;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ message: 'Not Found' }));
  }
});
server.listen(port, hostname, () => {
  console.log(`Server running at http://${hostname}:${port}/`);
});
