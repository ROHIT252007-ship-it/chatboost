import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  StyleSheet,
  Dimensions,
  Alert,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import Btn1 from '../componets/Btn1';

import EditIcon from '../assets/svg/Edit';
import { fonts } from '../style/font';
import Readonly from '../assets/svg/Readonly';
import Logout from '../assets/svg/Logout';
import imagepick from '../funtion/ImageFunction';
import { updateuser } from '../api/Update_user';
import { GetToken, deleteToken } from '../funtion/Asyncstorage';
import { getuserdata } from '../api/Getuser_api';
import Loder from '../componets/Loading'; // 👈 loader import

const width = Dimensions.get('window').width;

const Userinfo = () => {
  const [name, setname] = useState('');
  const [email, setemail] = useState('');
  const [image, setimage] = useState('');
  const [loading, setLoading] = useState(false); // 👈 loader state

  // Select Image
  const selectimage = async () => {
    const img = await imagepick();
    if (img) {
      setimage(img);
    }
  };

  // Save / Update User
  const save = async () => {
    setLoading(true);
    try {
      const token = await GetToken();
      if (token) {
        const update = await updateuser(name, image, token);
        Alert.alert(update.message || 'Profile updated successfully!');
      } else {
        Alert.alert('Token not found');
      }
    } catch (error) {
      Alert.alert('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const getuser = async () => {
    setLoading(true);
    try {
      const token = await GetToken();
      if (token) {
        const data = await getuserdata(token);
        if (data?.data && Array.isArray(data.data) && data.data.length > 0) {
          const user = data.data[0];
          setemail(user?.useremail || '');
          setname(user?.username || '');
          setimage(user?.image || '');
        } else {
          Alert.alert('User data empty');
        }
      } else {
        Alert.alert('Token not found');
      }
    } catch (error) {
      Alert.alert('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getuser();
  }, []);

  return (
    <View style={style.container}>
      {/* Loader */}
      {loading && <Loder visible={loading} text="Loading..." />}

      {/* Profile Image */}
      <View>
        <TouchableOpacity style={style.imagecontainer} onPress={selectimage}>
          <Image
            source={
              image
                ? { uri: `data:image/jpeg;base64,${image}` }
                : require('../assets/images/image.png')
            }
            style={style.Image}
          />
        </TouchableOpacity>
      </View>

      {/* Name Input */}
      <View style={style.input}>
        <TextInput
          style={style.inputtext}
          value={name}
          onChangeText={setname}
        />
        <EditIcon />
      </View>

      {/* Email Input */}
      <View style={style.input}>
        <TextInput
          style={style.inputtext}
          placeholder="rm02052007@gmail.com"
          value={email}
          onChangeText={setemail}
          editable={false}
        />
        <Readonly />
      </View>

      {/* Save Button */}
      <Btn1 titel="Save" onpress={save} />

      {/* Logout */}
      <TouchableOpacity style={style.logout} onPress={deleteToken}>
        <Text style={style.logoutText}>Log out</Text>
        <Logout />
      </TouchableOpacity>
    </View>
  );
};

export default Userinfo;

const style = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  input: {
    flexDirection: 'row',
    width: width * 0.8,
    padding: 5,
    paddingHorizontal: 20,
    alignItems: 'center',
    borderRadius: 50,
    margin: 10,
    backgroundColor: '#dfdcdcff',
  },
  inputtext: {
    flex: 1,
    fontFamily: fonts.semiBold,
    fontSize: 18,
    color: '#000000ff',
  },
  Image: {
    height: 170,
    width: 170,
    borderRadius: 100,
  },
  imagecontainer: {
    borderRadius: 100,
    marginBottom: 70,
    borderWidth: 3,
    padding: 5,
    borderColor: '#a7a6a6ff',
  },
  logout: {
    height: 50,
    flexDirection: 'row',
    justifyContent: 'center',
    width: width * 0.8,
    padding: 5,
    paddingHorizontal: 20,
    alignItems: 'center',
    borderRadius: 50,
    margin: 10,
    backgroundColor: '#ff000091',
  },
  logoutText: {
    color: '#ffffff',
    fontFamily: fonts.semiBold,
    marginHorizontal: 5,
    fontSize: 16,
  },
});
