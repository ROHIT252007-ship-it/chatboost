
const { createuser } = require("../model/auth_signup.model");
const { finduser } = require("../model/auth_login.model");
const { comparePassword } = require("../utils/hash.utils");
const { generateToken } = require("../utils/jwt");
const { sendotp,verifyotp } = require("../utils/otp");

exports.SignupController=async (req,res)=>{

    const {username,email,password}=req.body;
 
    const useregistered=await createuser(username,email,password);

  if(useregistered){
    return res.status(201).json({message:"User registered successfully", error:false});
  }  
  return res.status(500).json({message:"User registration failed" , error:true});


}
exports.LoginController=async (req,res)=>{
    const {email,password}=req.body;
    const user=await finduser(email);
    const compassword= await comparePassword(password,user.password);
    if(compassword){
        const payload={id:user.user_id,email:user.useremail};
        const token=await generateToken(payload)
        return  res.status(200).json({message:"Login successful", error:false,token:token});
    }else{
        return res.status(401).json({message:"Invalid email or password", error:true});
    }
};

exports.SendOtpController=async (req,res)=>{
  const {email}=req.body;
  const otp=await sendotp(email);
  if(otp){
    return res.status(200).json({message:"OTP sent successfully", error:false});
  }
  return res.status(500).json({message:"Failed to send OTP", error:true});
}


exports.VerifyOtpController=async (req,res)=>{
  const {email,otp}=req.body;
  const verify=await verifyotp(email,otp);
  if(verify){
    return res.status(200).json({message:"OTP verified successfully", error:false});
  }else{
    return res.status(400).json({message:"Invalid OTP", error:true});
  }
}
