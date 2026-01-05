const {userexists}=require("../model/auth_signup.model");
const {sendotp}=require("../utils/otp");

exports.signupMiddleware=async (req,res,next)=>{
    const {username,email,password}=req.body;

    if(!username || !email || !password){
        return res.status(400).json({message:'All fields are required', error: true});
    }
    
    if(password.length < 6){
        return res.status(400).json({message:'Password must be at least 6 characters long', error: true});
    }
    
    const emailRegex = /^[^\s@]+@[^\\s@]+\.[^\s@]+$/

    if(!emailRegex.test(email)){
        return res.status(400).json({message:'Invalid email format', error: true});
    }

    const userchackes= await userexists(email);
    if(userchackes){
        return res.status(400).json({message:'Email is already registered', error: true});
    }
    next();
}