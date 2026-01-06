import { View, Text, StyleSheet, TouchableOpacity } from 'react-native'
import React from 'react'

import Toptab from '../navigation/Toptab'
import User from '../assets/svg/User'
import { fonts } from '../style/font'
import { useNavigation } from '@react-navigation/native'


const Dashboard = () => {
    const navigation=useNavigation();
  return (


    <View style={{flex:1}}>
        <View style={styles.topbox}>
            <Text style={styles.logo}>
                ChatBoost
            </Text>
            <TouchableOpacity
            onPress={()=>navigation.navigate('Userinfo')}
            >
                <User />
            </TouchableOpacity>
        </View>
    <Toptab />
    </View>
 
  )
}

export default Dashboard

const styles=StyleSheet.create({
    topbox:{
        flexDirection:'row',
        justifyContent:'space-between',
        alignItems:'center',
        paddingHorizontal:30,
        paddingBlockStart:20,
        backgroundColor:"#ffffff"
    },
    logo:{
        fontFamily:fonts.bold,
        fontSize:30,
        color:'#5170FF'
    }
});
