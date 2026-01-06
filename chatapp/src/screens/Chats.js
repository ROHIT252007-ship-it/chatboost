import { View, Text, StyleSheet } from 'react-native'
import React from 'react'

import Usercom from '../componets/Usercom'
import { useEffect, useState } from 'react'
import { getchatuser } from '../api/chat_user'
import { GetToken } from '../funtion/Asyncstorage'
import { useIsFocused } from '@react-navigation/native'
import Loder from '../componets/Loading'

const Chats = () => {
  const [userdata, setUserdata] = useState([]);
  const [loading, setLoading] = useState(false);

  const reload=useIsFocused();
  const chatuser = async () => {
  setLoading(true);         
  try {
    const token = await GetToken();
    const data = await getchatuser(token);
    setUserdata(data);
  } catch (error) {
    console.error("Error fetching user data:", error);
  } finally {
    setLoading(false);      
  }
};

  useEffect(() => {
    if(reload){
    chatuser();
    }
  },[reload]);

  return (
    <View style={styles.container}>
      {loading ? (
        <Loder visible={loading} />
      ) : (
        <Usercom userdat={userdata} />
      )}
    </View>
  )
}

export default Chats

const styles = StyleSheet.create({
    container:{
      flex:1
    }
});