const http = require("http")
const express = require('express')
const app = express();
const path = require('path')
const server = http.createServer(app);
const {Server}  = require('socket.io')
app.use(express.static(path.resolve('./chatApp/public')));

const io = new Server (server);

io.on('connection',(socket)=>{

    socket.on('user-message',(Umsg)=>{
        socket.broadcast.emit('server-message',Umsg);
        console.log("Message received:", Umsg);
    })
    console.log("User connected", socket.id)

});






app.get('/',(req,res)=>{
    return res.sendFile(path.resolve('./public/index.html'))
})





server.listen(9000,()=> console.log("Server is running"))