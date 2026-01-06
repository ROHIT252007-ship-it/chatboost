import { View, Text, StyleSheet } from 'react-native'
import React, { useEffect, useState } from 'react'

import Useradd from '../componets/Useradd'
import { Inviteuserfunction } from '../api/Invite_user'
import { GetToken } from '../funtion/Asyncstorage'
import { useIsFocused } from '@react-navigation/native'
import Loder from '../componets/Loading'; 


const Inviteuser = () => {
  const [userdata, setUserdata] = useState([]);
  const [loading, setLoading] = useState(false);

  const reload=useIsFocused();

  const fetchData = async () => {
    setLoading(true); // 👈 start loader
    try {
      const token = await GetToken();
      const data = await Inviteuserfunction(token);
      if (data) {
        setUserdata(data.data);
      } else {
        console.log('users not available');
      }
    } catch (error) {
      console.error('Error fetching user data:', error);
    } finally {
      setLoading(false); // 👈 stop loader
    }
  };
  useEffect(() => {
    if(reload){
    fetchData();
    }
  },[reload]);
  return (
    <View style={styles.container}>
      {loading && <Loder visible={loading} text="Loading Users..." />}
      <Useradd userdat={userdata} />
    </View>
  )
}

export default Inviteuser

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});