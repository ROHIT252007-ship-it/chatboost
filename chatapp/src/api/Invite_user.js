const Inviteuserfunction =async (token) => {
  const uri="http://10.0.2.2:9000/users/invite-users";
  const respone=await  fetch(uri,{
        method:"POST",
        headers:{
            "Content-Type":"application/json",
            "Authorization":`Bearer ${token}`
        },  
    });
    if(!respone.ok){
        throw new Error("Something Went Wrong");
    }
    const data=await respone.json();
    return data;
}   

export {Inviteuserfunction};