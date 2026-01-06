import { GetToken } from "../funtion/Asyncstorage";

const removeuser=async(user2)=>{
const token =await GetToken();
const uri='http://10.0.2.2:9000/user/remove'
 const respone=await  fetch(uri,{
        method:"DELETE",
        headers:{
            "Content-Type":"application/json",
            "Authorization":`Bearer ${token}`
        },
        body:JSON.stringify({
            user2:user2
        })
    });
    if(!respone.ok){
        throw new Error("Something Went Wrong");
    }
    const data=await respone.json();
    return data;
}   

export default removeuser;