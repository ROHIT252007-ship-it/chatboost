const Adduser_api=async(user_id2,token)=>{
    const uri="http://10.0.2.2:9000/users/adduser";
    const respone=await  fetch(uri,{
          method:"POST",
          headers:{ 
                "Content-Type":"application/json",
                "Authorization":`Bearer ${token}`
            },
            body:JSON.stringify({user_id2:user_id2})
        }); 
        const data=await respone.json();
       if(!respone.ok){
          throw new Error(data.message || "Something Went Wrong");
       }
         return data;
}

export {Adduser_api};