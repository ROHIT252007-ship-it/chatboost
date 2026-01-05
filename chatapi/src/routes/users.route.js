const express= require('express');
const { inviteuser, getuserschat,adduser } = require('../controller/users.controller');
const route= express.Router();

route.get('/',(req,res)=>{
    res.send('User Route is working....');
});

route.post('/invite-users',inviteuser)
route.post('/get-users',getuserschat);
route.post('/adduser',adduser)

module.exports=route;