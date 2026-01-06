const verifyotp = async (email,enteredOtp) => {
  try {
    const uri = `http://10.0.2.2:9000/auth/verifyotp`;
    const response = await fetch(uri, {
      method: 'POST',
        headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ otp: enteredOtp, email: email }),
    });
    return await response.json();
  } catch (error) {
    console.error('Error during OTP verification:', error);
    throw error;
  }
};

const createprofile = async (user) => {
  try {
    const uri = `http://10.0.2.2:9000/auth/signup`;
    const response = await fetch(uri, {
      method: 'POST',
        headers: {
        'Content-Type': 'application/json',
        },
        body: JSON.stringify(user),
    });
    return await response.json();
  } catch (error) {
    console.error('Error during profile creation:', error);
    throw error;
  }
};
export { verifyotp,createprofile};