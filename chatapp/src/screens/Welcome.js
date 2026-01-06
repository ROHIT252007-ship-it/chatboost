import { View, Text, StyleSheet, Dimensions } from 'react-native';
import React from 'react';
import Logo from '../componets/Logo';
import Btn1 from '../componets/Btn1';
import { fonts } from '../style/font';
import { useNavigation } from '@react-navigation/native';


const { width } = Dimensions.get('window');
import { GetToken } from '../funtion/Asyncstorage';

const Welcome = () => {
    const navigantion=useNavigation();

    const checktoken=async()=>{
       const token=await GetToken();
       if(token){
        navigantion.navigate("Dashboard");
      }else{
         navigantion.navigate("Login");
    
       }
    }
  return (
    <View style={styles.container}>

      <View style={styles.logoContainer}>
        <Logo />
      </View>

      <View style={styles.bottomContainer}>
        <Text style={styles.title}>
          Welcome to ChatBoost
        </Text>

        <Text style={styles.permissionText}>
          Read our <Text style={styles.link}>Privacy Policy</Text>. Tap
          “Agree and Continue” to accept our
          <Text style={styles.link}>Terms of Services</Text>.
        </Text>

        <Btn1 titel="Agree and Continue" onpress={checktoken}/>
      </View>

    </View>
  );
};

export default Welcome;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },


  logoContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  bottomContainer: {
    paddingBottom: 30,
    alignItems: 'center',
    width: width * 0.9,
    alignSelf: 'center',
  },

  title: {
    fontFamily: fonts.semiBold,
    fontSize: 20,
    marginBottom: 12,
    textAlign: 'center',
  },

  permissionText: {
    fontFamily: fonts.regular,
    fontSize: 16,
    textAlign: 'center',
    lineHeight: 24,
    color: '#111',
    marginBottom: 20,
  },

  link: {
    color: '#5170FF',
    fontFamily: fonts.semiBold,
  },
});
