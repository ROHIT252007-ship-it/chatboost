const express = require('express');
const route =express.Router();

const {SignupController, LoginController, SendOtpController, VerifyOtpController}=require('../controller/auth.controller');
const {signupMiddleware}=require('../middleware/signup.middleware');

route.get('/',(req,res)=>{
    res.send('Auth Route is working....');
});
route.post('/signup',signupMiddleware,SignupController);
route.post('/login',LoginController)
route.post('/sendotp',SendOtpController);
route.post('/verifyotp',VerifyOtpController)

module.exports=route;