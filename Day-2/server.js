

const http = require('http');

http.createServer(function(req, res){

    res.write("Welcome to backend");

    res.end();

}).listen(3000, () =>{
    console.log("Server running on port 3000")
})

