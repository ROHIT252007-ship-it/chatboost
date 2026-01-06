const loginapi=async (data)=>{
    const uri="http://10.0.2.2:9000/auth/login";
    const respone=await fetch(uri,{
        method:"POST",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify({
            email:data.email,
            password:data.password
        })
    });
    const responeData=await respone.json();
    return responeData;

}

export {loginapi};