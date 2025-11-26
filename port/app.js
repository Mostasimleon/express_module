const http = require('http');

const webserver = http.createServer((req, res) => {

    res.writeHead(200, { 'content-type': 'text/html' });
    res.end(
        '<h1> helllo, mostasim leon </h1>'
    )
});

webserver.listen(5000, () => {
    console.log('server is runnig....');
})