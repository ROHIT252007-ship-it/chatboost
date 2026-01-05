const db=require("../config/db");

exports.finduser=async (email)=>{
    const sql="SELECT * FROM `users` WHERE `useremail`=?;";
    const [rows]=await db.execute(sql,[email]);
    if(rows.length > 0){
      return rows[0];
    }else{
      return null;
    }
}