import { View, TextInput, StyleSheet, Text } from 'react-native';
import React, { useState, useRef } from 'react';

import Btn1 from '../componets/Btn1';
import { fonts } from '../style/font';
import { useNavigation, useRoute } from '@react-navigation/native';

import { verifyotp, createprofile } from '../api/Otp_verify';
import Validationmodal from '../componets/Validation_modal';
import Loder from '../componets/Loading';

const Otp = () => {
  const [otp, setOtp] = useState(['', '', '', '']);
  const inputs = useRef([]);
  const navigation = useNavigation();
  const route = useRoute();
  const { user } = route.params;

  const [modalVisible, setModalVisible] = useState(false);
  const [modalMessage, setModalMessage] = useState('');
  const [loading, setLoading] = useState(false); 

  const handleOtp = (text, index) => {
    const newOtp = [...otp];
    newOtp[index] = text;
    setOtp(newOtp);

    
    if (text && index < 3) {
      inputs.current[index + 1].focus();
    }
  };

  const otpverify = async () => {
    const enteredOtp = otp.join('');
    setLoading(true); 
    try {
      const otpresult = await verifyotp(user.email, enteredOtp);
      setModalMessage(otpresult.message);
      setModalVisible(true);

      if (!otpresult.error) {
        const userenter = await createprofile(user);
        if (!userenter.error) {
          navigation.navigate('Login');
        } else {
          setModalMessage(userenter.message || 'Profile creation failed');
          setModalVisible(true);
        }
      }
    } catch (error) {
      setModalMessage('Something went wrong. Please try again.');
      setModalVisible(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>

      {loading && <Loder visible={loading} text="Verifying OTP..." />}

    
      <Validationmodal
        visible={modalVisible}
        message={modalMessage}
        onClose={() => setModalVisible(false)}
      />

      <View>
        <Text style={styles.phonetext}>
          OTP has been sent to *****12@gmail.com
        </Text>

        {/* OTP Inputs */}
        <View style={styles.otpbox}>
          {otp.map((value, index) => (
            <TextInput
              key={index}
              ref={ref => (inputs.current[index] = ref)}
              style={styles.otpInput}
              maxLength={1}
              keyboardType="number-pad"
              value={value}
              onChangeText={text => handleOtp(text, index)}
            />
          ))}
        </View>

        <View style={styles.btn}>
          <Btn1 titel="Verify" onpress={otpverify} />
        </View>
      </View>
    </View>
  );
};

export default Otp;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignContent: 'center',
  },
  otpbox: {
    flexDirection: 'row',
    gap: 8,
    justifyContent: 'center',
  },
  otpInput: {
    borderColor: '#5170FF',
    borderWidth: 2,
    height: 70,
    width: 70,
    borderRadius: 13,
    fontFamily: fonts.bold,
    fontSize: 30,
    textAlignVertical: 'center',
    textAlign: 'center',
  },
  phonetext: {
    textAlign: 'center',
    fontFamily: fonts.semiBold,
    fontSize: 16,
    marginBottom: 20,
  },
  btn: {
    marginTop: 40,
    alignItems: 'center',
  },
});
