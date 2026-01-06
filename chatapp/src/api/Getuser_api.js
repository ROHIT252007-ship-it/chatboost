const getuserdata=async(token)=>{
    const uri="http://10.0.2.2:9000/user/getuser";
    const respone=await  fetch(uri,{
          method:"POST",
          headers:{ 
                "Content-Type":"application/json",
                "Authorization":`Bearer ${token}`
            },
            body:JSON.stringify()
        }); 
        const data=await respone.json();
       if(!respone.ok){
          throw new Error(data.message || "Something Went Wrong");
       }
         return data;
}
export {getuserdata};