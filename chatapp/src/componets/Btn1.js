import { View, Text, TouchableOpacity, StyleSheet, Dimensions } from 'react-native'
import React from 'react'
import { fonts } from '../style/font'

const Btn1 = ({titel,onpress}) => {
    const width=Dimensions.get('window').width;
  return (
    <View>
      <TouchableOpacity onPress={onpress} style={[style.btn, {width:width * 0.8}]}>
        <Text style={style.btntext}>{titel}</Text>
      </TouchableOpacity>
    </View>
  )
}

export default Btn1
const style=StyleSheet.create({
  btn:{
    backgroundColor:'#5170FF', 
    padding:10,
    borderRadius:25,
    marginTop:20,
    height:50,
    justifyContent:'center',
    alignContent:'center'
    
      },
    btntext:{
        color:'#fff',
        fontFamily:fonts.semiBold,
        fontSize:18,
        textAlign:'center',
    }

})