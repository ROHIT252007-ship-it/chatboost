const express = require('express');
const db = require('./db');
const app =express();
const cors = require('cors');

app.use(cors());

app.use(express.json({ limit: '15mb' }));
app.use(express.urlencoded({ extended: true, limit: '15mb' }));


const authRoute = require('../routes/auth.route');
const usersRoute = require('../routes/users.route');
const userRoute=require('../routes/user.route')


app.get('/',(req,res)=>{
    res.send('API is running....');
});

app.use('/auth',authRoute);
app.use('/users',usersRoute)
app.use('/user',userRoute)




module.exports=app;