const {getuserdata,addUserToDB,findIds,getchatusers}=require('../model/users.model');
const {getIdbyToken}=require('../utils/jwt');

const inviteuser = async (req, res) => {
  try {
    const authorization = req.headers.authorization;
    if (!authorization) return res.status(401).json({ message: "Authorization header missing", error: true });

    const token = authorization.split(' ')[1];
    if (!token) return res.status(401).json({ message: "Token missing", error: true });

    const user_id = await getIdbyToken(token);
    if (!user_id) return res.status(401).json({ message: "Invalid token", error: true });

    const inviteusers = await getuserdata(user_id);
    if (inviteusers && inviteusers.length > 0) {
      return res.status(200).json({ message: "Users fetched successfully", data: inviteusers });
    } else {
      return res.status(404).json({ message: "No users found", error: true });
    }

  } catch (error) {
    console.error("Error in inviteuser:", error); 
    return res.status(500).json({ message: "Something Went Wrong", error: true });
  }
};


const getuserschat=async(req,res)=>{
    const authorization=req.headers.authorization;
    if(!authorization){
        return  res.status(401).json({message:"Authorization header missing", error:true});
    }
    const token=authorization.split(' ')[1];
    if(!token){
        return res.status(401).json({message:"Token missing", error:true});
    }

    const user_id=await getIdbyToken(token);
    if(!user_id){
        return res.status(401).json({message:"Invalid token", error:true});
    }   
    const chatusers= await getchatusers(user_id);
    if(chatusers.length>0){
        return res.status(200).json(chatusers);
    }
    return res.status(404).json({message:"No users found", error:true});

   
}

const adduser=async(req,res)=>{
    const {user_id2}=req.body;
    const authorization=req.headers.authorization;
    if(!authorization){
        return res.status(401).json({message:"Authorization header missing", error:true});
    }
    const token=authorization.split(' ')[1];
    if(!token){
        return res.status(401).json({message:"Token missing", error:true});
    }   

    const user_id1=await getIdbyToken(token);

    if(!user_id1){
        return res.status(401).json({message:"Invalid token", error:true});
    }
    const findids=await findIds(user_id1,user_id2);

    if(findids){
        return res.status(400).json({message:"User already added", error:true});
    }
    const result=await addUserToDB(user_id1,user_id2);

    if(result.error){
        return res.status(500).json({message:result.message, error:true});
    }
}


module.exports={inviteuser,getuserschat,adduser};