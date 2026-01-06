const createuser = async (data) => {
  try {
    const uri = `http://10.0.2.2:9000/auth/sendotp`;
    const response = await fetch(uri, {
      method: 'POST',
      headers: {    
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });
    return await response.json();
  }
    catch (error) {
    console.error('Error during user creation:', error);
    throw error;
  } 
};

export { createuser };