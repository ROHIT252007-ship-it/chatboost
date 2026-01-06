const loginvalidation = (data) => {
    let errors = {};
    let message = "";

    if (!data.email) {
        errors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(data.email)) {
        errors.email = "Email address is invalid";
    }
    if (!data.password) {
        errors.password = "Password is required";
    }else if (data.password.length < 6) {
        errors.password = "Password must be at least 6 characters";
    }


    if (Object.keys(errors).length > 0) {
        message = Object.values(errors)[0];
    }
    return {
        errors,
        message,   
        isValid: Object.keys(errors).length === 0,
    };
};

export { loginvalidation };