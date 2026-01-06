
import { launchImageLibrary } from 'react-native-image-picker';


const imagespick=async ()=>{
    const result=await launchImageLibrary({
        mediaType:'photo',
        includeBase64:true,
        quality:1,
    });
     const base64 = result.assets[0].base64;
    return base64;
}
export default imagespick;