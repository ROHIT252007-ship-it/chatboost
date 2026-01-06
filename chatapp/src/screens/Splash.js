import { View, Text } from 'react-native'
import React, { useEffect } from 'react'
import Logo from '../componets/Logo'
import { useNavigation } from '@react-navigation/native'

const Splash = () => {

  const navigantion = useNavigation();

  useEffect(() => {
    setTimeout(() => {
      navigantion.replace('Welcome');
    }, 2000);
  }, [])

  return (
    <View style={{flex:1,justifyContent:'center',alignItems:'center'}}>
      <Logo />
    </View>
  )
}

export default Splash
 
