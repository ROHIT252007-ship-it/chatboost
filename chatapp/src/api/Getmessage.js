const getmessage=async(token,user_id2)=>{
    const uri='http://10.0.2.2:9000/user/getmessage';
    const respone=await fetch(uri,{
          method:"POST",
          headers:{ 
                "Content-Type":"application/json",
                "Authorization":`Bearer ${token}`
            },
            body:JSON.stringify({senderid:user_id2})
        }); 
        const data=await respone.json();
       if(!respone.ok){
          throw new Error(data.message || "Something Went Wrong");
       }
         return data;
}

export {getmessage};
