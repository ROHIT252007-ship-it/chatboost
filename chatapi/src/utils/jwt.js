const jwt=require("jsonwebtoken");


const secret=process.env.jsonwebtoken_secret;

exports.generateToken=(payload)=>{
    return jwt.sign(payload,secret);
}

exports.getIdbyToken=(token)=>{
    try{
        const decoded=jwt.verify(token,secret);
        return decoded.id;
    }catch(err){
        return null;
    }   
}   
