import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Image,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import { useNavigation, useRoute } from '@react-navigation/native';

import Back from '../assets/svg/Back';
import Removeuser from '../assets/svg/Removeuser';
import Send from '../assets/svg/Send';
import { fonts } from '../style/font';
import Massages from '../componets/Massages';
import { io } from 'socket.io-client';
import { GetToken } from '../funtion/Asyncstorage';
import {getmessage} from '../api/Getmessage'
import RemoveuserModal from '../componets/Remove_modal'

const Chat = () => {

  const route = useRoute();
  const { user } = route.params;
  const navigation = useNavigation();

  const [socket,setsoket]=useState(null);
  const [messages,setmessages]=useState([]);
  const [message,setmessage]=useState('');
  const [token,settoken]=useState();

  const [modalVisible,setModalVisible]=useState(false);

  useEffect(()=>{
    let newio;        
      const setupsocket=async()=>{
      const maintoken=await GetToken();
        settoken(maintoken)
       newio=io('http://10.0.2.2:9000',{
        transports:['websocket']
      });
      setsoket(newio);
      newio.emit("register",maintoken)
      const mess=await getmessage(maintoken,user.user_id);
      setmessages(mess.data);

      newio.on("receive-message",(data)=>{
        setmessages((prev)=>[...prev,data]);

      })
    }
    setupsocket(); 
   return () => {
    if (newio) {
      newio.disconnect();
    }
  };
  },[])

  const sendmessage=()=>{
    if(socket){
      const data={
        token:token,
        toid:user.user_id,
        message:message
      }
      socket.emit("send-message",data);
       setmessages((prev) => [...prev, data]); 
       
      setmessage('');
    }
  }
  return (
    <View style={style.container}>
      <RemoveuserModal 
       visible={modalVisible} 
        onClose={() => {setModalVisible(false)} } 
        userid={user.user_id}
        />
      <View style={style.top}>
        <View style={style.namesection}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Back />
          </TouchableOpacity>
          <Image
            source={
              user?.image
                ? { uri: `data:image/jpeg;base64,${user.image}` }
                : require('../assets/images/image.png') // optional
            }
            style={style.image}
          />
          <Text style={style.name}>{user.username}</Text>
        </View>
        <View style={style.remove}>
          <TouchableOpacity onPress={()=>setModalVisible(true)}>
            <Removeuser />
          </TouchableOpacity>
        </View>
      </View>
      <View style={style.center}>
        <ScrollView>
          <Massages messages={messages} sender={user.user_id}/>
        </ScrollView>
      </View>
      <View style={style.buttom}>
        <View style={style.inputview}>
          <TextInput style={style.input}
           placeholder="Type your message"
  value={message}
  onChangeText={setmessage} />
        </View >
        <TouchableOpacity onPress={sendmessage}> 
           <Send style={style.send} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Chat;

const style = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffffff',
    justifyContent: 'space-between',
  },
  top: {
    justifyContent: 'space-between',
    flexDirection: 'row',
    borderBottomWidth: 2,
    height: 80,
    alignItems: 'center',
    padding: 10,
  },
  namesection: {
    flexDirection: 'row',
    gap: 5,
  },
  image: {
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 2,
    borderColor: '#717171ff',
  },
  name: {
    fontFamily: fonts.bold,
    textAlignVertical: 'center',
    marginLeft: 10,
    fontSize: 19,
  },
  remove: {
    marginRight: 10,
  },
  center: {
    flex: 1,
  },
  buttom: {
    marginBottom: 15,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 15,
    gap: 10,
  },
  inputview: {
    flex: 1,
    backgroundColor: '#ecececff',
    borderRadius: 50,
    height: 50,
    justifyContent: 'center',
  },
  input: {
    marginLeft: 15,
    fontFamily: fonts.medium,
    fontSize: 16,
  },
});
