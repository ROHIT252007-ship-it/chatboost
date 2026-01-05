const express=require('express');
const Route =express.Router();

const { updateuser,getuser,getmessage,removeuser } = require('../controller/user.controller');

Route.get('/',(req,res)=>{
    res.send("hello");
});

Route.put('/update',updateuser);
Route.post('/getuser',getuser);
Route.post('/getmessage',getmessage)
Route.delete('/remove',removeuser)



module.exports=Route;