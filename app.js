const express = require("express");
const app = express();

app.get("/", function(req,res){
    res.send("<h1>Site para Desenvolvimento de Software em Nuvem, segundo projeto</h1>");
})

app.get("/home", function(req,res){
    res.send("<h1>This would be an example of a homepage (it was also modified in 27/10/25 at 7:18 pm)</h1>");
})

app.get("/search/:name", function(req,res){
    res.send("name search: " + req.params.name);
})

app.get("/register/{:name}", function(req,res){
    var name = req.params.name;
    if (name){
        res.send("<h1>name " + name + " added</h1>");
    }else{
        res.send("name added");
    }
})

app.listen(process.env.PORT ?? 4000,function(error){
    if (error){
        console.log("Error Initializing.");
    }else{
        console.log("Server Initialized.");
    }
})