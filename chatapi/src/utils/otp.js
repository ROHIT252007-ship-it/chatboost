const nodemailer = require('nodemailer');

const otpStore = {} ;

const sendotp=async(email)=>{
        
    const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS,
        },
    });
    
    const otp=Math.floor(1000 + Math.random() * 9000).toString();
    otpStore[email]=otp;

    const mailOptions = {
        from: process.env.EMAIL_USER,
        to: email,
        subject: 'chatboost OTP Verification',
        text: `Your OTP code is: ${otp}`,
    };  
    await transporter.sendMail(mailOptions);
    return true;
}

const verifyotp=(email,otp)=>{
    if(otpStore[email] && otpStore[email]===otp){
        delete otpStore[email];
        return true;
    }
    return false;
}

module.exports={sendotp,verifyotp};