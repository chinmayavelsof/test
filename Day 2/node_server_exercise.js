// Require HTTP module
const http = require('http');

// Define the books array of object
const books = [
  {
    BookId: 1,
    BookName: 'Book 1',
    Author: 'Author 1',
    Price: 499,
    Pages: 464
  },
  {
    BookId: 2,
    BookName: 'Book 2',
    Author: 'Author 2',
    Price: 399,
    Pages: 278
  },
  {
    BookId: 3,
    BookName: 'Book 3',
    Author: 'Author 3',
    Price: 699,
    Pages: 520
  }
];

// Create the server
const server = http.createServer((req, res) => {

    // Success
    if (req.method === 'GET' && req.url === '/books') {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(books));
    } else {
    // Fail
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end('Route not found');
    }

});

// Listen on the port 3000
server.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});
