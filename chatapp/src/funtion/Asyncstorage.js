import AsyncStorage from "@react-native-async-storage/async-storage";


const StoreToken=async(token)=>{
    try {
    const storage=await AsyncStorage.setItem('userToken',token);
    return true;
    } catch (error) {
        console.log("Error storing the token",error);
    }   
}

const GetToken=async()=>{
    try {
        const token=await AsyncStorage.getItem('userToken');
        return token;
    } catch (error) {
        console.log("Error getting the token",error);
    }
}
const deleteToken = async () => {
  try {
    await AsyncStorage.removeItem('userToken');
  } catch (error) {
    console.log('Error deleting token', error);
  }
};


export {StoreToken,GetToken,deleteToken};