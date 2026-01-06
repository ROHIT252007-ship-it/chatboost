import { View, Text, Image, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import React from 'react';
import { fonts } from '../style/font';

import Useraddicon from '../assets/svg/Useraddicon'
import { GetToken } from '../funtion/Asyncstorage';
import { Adduser_api } from '../api/Adduser_api';

const Useradd = ({ userdat }) => {

  const userAdd=async (user_id2)=>{
    try {
    const token=await GetToken();
    const adduser=await Adduser_api(user_id2,token);

    if(adduser){
      alert("User Added Successfully");
    
    }else{
      alert("Failed to Add User");
    }
    } catch (error) {
      Alert.alert(error.message);
    }
  }
  return (
    <View>
      <ScrollView>
      <TouchableOpacity>

      {userdat.map((item, index) => {
        return(
          <View style={style.maincontainer} key={index}>
          <View style={style.imagebox}>
            <Image
              source={
                item?.image
                  ? { uri: `data:image/jpeg;base64,${item.image}` }
                  : require('../assets/images/image.png') // optional
              }
              style={style.image}
            />
          </View>
          <View style={style.text}>
            <Text style={style.name} >{item.username}</Text>
            <Text style={style.email} >{item.useremail}</Text>
          </View>
          <View style={style.icon}>
            <TouchableOpacity onPress={()=>userAdd(item.user_id)}>
                <Useraddicon />
            </TouchableOpacity>
          </View>
        </View>
     ) })}
     </TouchableOpacity>
     </ScrollView>
    </View>
  );
};

export default Useradd;

const style = StyleSheet.create({
  maincontainer: {
    flexDirection: 'row',
    padding: 10,
    borderBottomWidth: 1,
    gap: 20,
    margin:5
  },
  image: {
    width: 90,
    height: 90,
    margin: 3,
    borderRadius: 50,
  },
  imagebox: {
    borderRadius: 50,
    borderWidth: 2,
    borderColor: '#a6a6a6ff',
  },
  text:{
    flex:1,
    justifyContent:'center',
  },
  name:{
    fontFamily:fonts.semiBold,
    fontSize:25
  },
  email:{
    fontFamily:fonts.medium,
    fontSize:14
  },
  icon:{
    justifyContent:'center',
    margin:10
  }
});
