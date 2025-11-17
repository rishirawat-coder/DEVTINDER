const express = require("express")
const app = express();


app.get("/" , function(req,res){
    res.send("server starte on dashboard ")

})

app.get("/test" , function(req,res){
    res.send("server started on testt route ")


})
app.get("/hello" , function(req,res){
    res.send("server started on app route ")

})


app.listen(4000 , ()=>{
    console.log("server run port number 4000")

})