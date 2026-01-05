const db=require('../config/db');

const getuserdata=async(user_id)=>{    
    const query=`SELECT * FROM users u WHERE u.user_id NOT IN ( SELECT user_id2 FROM connection WHERE user_id1 = ? UNION SELECT user_id1 FROM connection WHERE user_id2 = ? ) AND u.user_id != ?;`;
    const [rows]=await db.execute(query,[user_id,user_id,user_id]);
    return rows;
}

const getchatusers=async(user_id)=>{    
    const query=`SELECT * FROM users u WHERE u.user_id IN ( SELECT user_id2 FROM connection WHERE user_id1 = ? UNION SELECT user_id1 FROM connection WHERE user_id2 = ? ) AND u.user_id != ?;`;
    const [rows]=await db.execute(query,[user_id,user_id,user_id]);
    return rows;
}

const addUserToDB=async(userid,adduserid)=>{
    try{
        const query="INSERT INTO `connection` (`conn_id`, `user_id1`, `user_id2`, `time_conn`) VALUES (NULL, ?, ?, current_timestamp());"  
        await db.execute(query,[userid,adduserid]);
        return {message:"User added successfully", error:false};
    }
    catch(err){
        return {message:err.message, error:true};
    }
}

const findIds=async(userid,adduserid)=>{
    const query=`SELECT * FROM connection WHERE (user_id1=? AND user_id2=?) OR (user_id1=? AND user_id2=?)`;
    const [rows]=await db.execute(query,[userid,adduserid,adduserid,userid]);
    if(rows.length>0){
        return true;
    }else{
        return false;
    }
}
module.exports={getuserdata,addUserToDB,findIds,getchatusers};


