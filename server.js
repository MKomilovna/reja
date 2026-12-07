const dns = require("dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);

const http = require("http");
const mongodb = require("mongodb");

let db;
const connectionString = "mongodb+srv://minasumina757_db_user:Manzura_7@cluster0.tqcshan.mongodb.net/REJA";

mongodb.connect(
    connectionString,
    {
    useNewUrlParser: true,
    useUnifiedTopology: true,
},
 (err, client) => {
    if(err) console.log("ERROR on connection MongoDB", err);
    else {
        console.log("MongoDB connection succeed");
        module.exports = client;
        // console.log(client);
        const app = require("./app");
        const server = http.createServer(app);
let PORT = 3000;
server.listen(PORT, function () {
    console.log(`The server is running successfully on port: ${PORT}, http://localhost:${PORT}`);
});
    }
});


