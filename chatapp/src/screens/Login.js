import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import React, { useState } from 'react';
import Logo from '../componets/Logo';
import Btn1 from '../componets/Btn1';
import { fonts } from '../style/font';
import EmailIcon from '../assets/svg/Email';
import Lock from '../assets/svg/Password';
import { useNavigation } from '@react-navigation/native';

import { loginvalidation } from '../funtion/Login_validation';
import ValidationModal from '../componets/Validation_modal';
import { loginapi } from '../api/Login_api';

import { StoreToken } from '../funtion/Asyncstorage';
import Loder from '../componets/Loading';
const Login = () => {
  const navigantion = useNavigation();

  const [email, setemail] = useState('');
  const [password, setpassword] = useState('');

  const [modalVisible, setModalVisible] = useState(false);
  const [modalMessage, setModalMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const user = {
    email: email,
    password: password,
  };
  const loginhandel = async () => {
    const validation = loginvalidation(user);
    if (!validation.isValid) {
      setModalMessage(validation.message);
      setModalVisible(true);
    } else {
       try {
        setLoading(true);
        const loginuser = await loginapi(user);
        if (loginuser.error) {
          setModalMessage(loginuser.message);
          setModalVisible(true);
        } else {
          const tokenStored = await StoreToken(loginuser.token);
          if (!tokenStored) {
            setModalMessage('Failed to store the authentication token.');
            setModalVisible(true);
            return;
          } else {
            navigantion.navigate('Dashboard');
          }
        }
      } catch (error) {
        setModalMessage('Something went wrong. Please try again.');
        setModalVisible(true);
      } finally {
        setLoading(false); 
      }
    }
  };
  return (
    <View style={styles.container}>
       {loading && <Loder visible={loading} text="Logging in..." />}
      <ValidationModal
        visible={modalVisible}
        message={modalMessage}
        onClose={() => {
          setModalVisible(false);
        }}
      />
      <Logo />
      <View style={styles.btomContainer}>
        <Text style={styles.headertext}>Login to your Account</Text>
        <View style={styles.email}>
          <Text style={styles.inputtext}>Email</Text>
          <View style={styles.input}>
            <EmailIcon size={20} color="#5170FF" />
            <TextInput
              placeholder="Enter your email"
              value={email}
              onChangeText={text => setemail(text)}
            />
          </View>
        </View>
        <View style={styles.password}>
          <Text style={styles.inputtext}>Password</Text>
          <View style={styles.input}>
            <Lock size={20} color="#5170FF" />
            <TextInput
              placeholder="Enter your password"
              secureTextEntry={true}
              value={password}
              onChangeText={text => setpassword(text)}
            />
          </View>
        </View>
        <Btn1 titel="Login" onpress={loginhandel} />
        <TouchableOpacity onPress={() => navigantion.navigate('Signup')}>
          <Text style={styles.footertext}>
           Don't have an account?
            <Text
              style={{
                color: '#5170FF',
                fontFamily: fonts.semiBold,
                fontSize: 16,
              }}
            >
              Sing up
            </Text>
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Login;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  btomContainer: {
    width: '80%',
    alignItems: 'center',
    gap: 15,
    marginTop: 30,
  },
  headertext: {
    fontSize: 24,
    fontFamily: fonts.bold,
    marginBottom: 20,
  },
  email: {
    width: '100%',
    gap: 5,
  },
  password: {
    width: '100%',
    gap: 5,
  },
  input: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: '#F0F0F0',
    paddingHorizontal: 15,
    borderRadius: 26,
    height: 50,
    marginTop: 5,
  },
  inputtext: {
    fontSize: 16,
    fontFamily: fonts.semiBold,
    color: '#111',
  },
  footertext: {
    marginTop: 20,
    fontFamily: fonts.regular,
    fontSize: 16,
  },
});
