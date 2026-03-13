const express=require("express");

const app=express(); //server instance created

app.get("/",(req,res)=>{ //sending user responses from server
    res.send("Hello World");
});

app.get("/about",function(req,res){
    res.send("This is about page");
})

app.listen(3000); // server started at port 3000
//server can also send requests but by socket.io

