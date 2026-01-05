const db=require('../config/db')

exports.updatemodaluser=async(name,image,user_id)=>{
    try{
    const sql='UPDATE `users` SET `username` = ?, `image` = ? WHERE `users`.`user_id` = ?;'
    const [result]=await db.execute(sql,[name,image,user_id]);
    if(result){
        return result;
    }
    return false;
    }catch(error){
        console.log(error);
    }

}

exports.getusermodal=async(user_id)=>{
    const sql='SELECT * FROM `users` WHERE `user_id` = ?'
    const [result]=await db.execute(sql,[user_id]);
    if(result.length >0){
        return result;
    }
    return false;
}
exports.sevemessage=async(sendeid,resiver_id,message)=>{
    const sql='INSERT INTO `messages` (`mess_id`, `sender_id`, `resiver_id`, `message`) VALUES (NULL, ?, ?, ?)';
    const [result]=await db.execute(sql,[sendeid,resiver_id,message])
}
exports.getmessagemodal=async(userid,sendeid)=>{
    const sql='SELECT * FROM messages WHERE (sender_id = ? AND resiver_id = ?) OR (sender_id = ? AND resiver_id = ?) ORDER BY mess_id DESC';
    const [result]=await db.execute(sql,[userid,sendeid,sendeid,userid])
     if(result.length >0){
        return result;
    }
    return false;
}

exports.removeusermodal=async(user1,user2)=>{
    const sql='DELETE FROM connection WHERE  (user_id1 = ? AND user_id2 = ?) OR (user_id1 = ? AND user_id2 = ?)';
    const [result]=await db.execute(sql,[user1,user2,user2,user1]);
    if(result){
        return true;
    }
    return false
}