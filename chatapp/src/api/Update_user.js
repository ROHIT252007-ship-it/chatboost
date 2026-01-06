const updateuser=async(name,image,token)=>{

     const uri="http://10.0.2.2:9000/user/update";
    const respone=await  fetch(uri,{
          method:"PUT",
          headers:{ 
                "Content-Type":"application/json",
                "Authorization":`Bearer ${token}`
            },
            body:JSON.stringify({name:name,image:image})
        }); 
        const data=await respone.json();
       if(!respone.ok){
          throw new Error(data.message || "Something Went Wrong");
       }
         return data;
}

export {updateuser}