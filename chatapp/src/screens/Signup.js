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
import { useNavigation } from '@react-navigation/native';

import { signupvalidation } from '../funtion/Signup_validaton';

import User from '../assets/svg/User';
import EmailIcon from '../assets/svg/Email';
import Lock from '../assets/svg/Password';

import ValidationModal from '../componets/Validation_modal';
import { createuser } from '../api/Signup_api';
import Loder from '../componets/Loading'; // 👈 loader import

const Signup = () => {
  const navigantion = useNavigation();

  const [username, setusername] = useState('');
  const [email, setemail] = useState('');
  const [password, setpassword] = useState('');

  const [modalVisible, setModalVisible] = useState(false);
  const [modalMessage, setModalMessage] = useState('');
  const [loading, setLoading] = useState(false); // 👈 loader state

  const user = {
    username: username,
    email: email,
    password: password,
  };

  const Signuphandel = async () => {
    const validation = signupvalidation(user);
    if (!validation.isValid) {
      setModalMessage(validation.message);
      setModalVisible(true);
    } else {
      try {
        setLoading(true); 
        const createusers = await createuser(user);
        if (createusers.error) {
          setModalMessage(createusers.message);
          setModalVisible(true);
        } else {
          navigantion.navigate('Otp', { user: user });
        }
      } catch (error) {
        setModalMessage('Something went wrong. Please try again.');
        setModalVisible(true);
      } finally {
        setLoading(false); // 👈 stop loader
      }
    }
  };

  return (
    <View style={styles.container}>
      {/* Loader */}
      {loading && <Loder visible={loading} text="Creating Account..." />}

      {/* Validation Modal */}
      <ValidationModal
        visible={modalVisible}
        message={modalMessage}
        onClose={() => setModalVisible(false)}
      />

      {/* Logo */}
      <Logo />

      {/* Signup Form */}
      <View style={styles.btomContainer}>
        <Text style={styles.headertext}>Sign up for an Account</Text>

        {/* Name Input */}
        <View style={styles.email}>
          <Text style={styles.inputtext}>Name</Text>
          <View style={styles.input}>
            <User size={20} color="#5170FF" />
            <TextInput
              placeholder="Enter your name"
              value={username}
              onChangeText={text => setusername(text)}
            />
          </View>
        </View>

        {/* Email Input */}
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

        {/* Password Input */}
        <View style={styles.password}>
          <Text style={styles.inputtext}>Password</Text>
          <View style={styles.input}>
            <Lock size={20} color="#5170FF" />
            <TextInput
              placeholder="Enter your password"
              value={password}
              onChangeText={text => setpassword(text)}
              secureTextEntry={true}
            />
          </View>
        </View>

        {/* Signup Button */}
        <Btn1 titel="Sign up" onpress={Signuphandel} />

        {/* Login Link */}
        <TouchableOpacity onPress={() => navigantion.navigate('Login')}>
          <Text style={styles.footertext}>
            Already have an Account?{' '}
            <Text
              style={{
                color: '#5170FF',
                fontFamily: fonts.semiBold,
                fontSize: 16,
              }}
            >
              Log in
            </Text>
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Signup;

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
