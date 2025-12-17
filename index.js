const http = require('http');


const server = http.createServer((req, resp) => {
    resp.writeHead(200, {'Content-Type': 'text\html'});

    resp.end("<h1>Welcome to my Server by <span style='color:red'>Qudus</h1>")
});

const serverPort = 7000;
server.listen(serverPort, () => {
    console.log("sever running on port http://localhost:" + serverPort);
});