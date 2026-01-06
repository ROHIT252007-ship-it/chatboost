import { View, Text, Image, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import React from 'react';
import { fonts } from '../style/font';
import { useNavigation } from '@react-navigation/native';

const Usercom = ({ userdat }) => {
  const navigation =useNavigation();
  return (
    <View>
      <ScrollView>
 

      {userdat.map((item, index) => {
        return(
          <TouchableOpacity key={index} onPress={()=>navigation.navigate('Chat',{user:item})}>
          <View style={style.maincontainer} >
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
        </View>
        </TouchableOpacity>
     ) })}
    
     </ScrollView>
    </View>
  );
};

export default Usercom;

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
    fontSize:16
  }
});
