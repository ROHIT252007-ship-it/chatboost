import { View, Text } from 'react-native'
import React from 'react'
import { fonts } from '../style/font'

const Massages = ({messages,sender}) => {
  

  return (
    <View>{
      
      messages.map((message) => (
        <View  key={message.mess_id} style={styles.chatrow} >
        <View style={[styles.messageContainer,message.sender_id===sender ?styles.sender:styles.receiver]}>        
          <Text style={[styles.messageText,message.sender_id===sender ?styles.sender:styles.receiver]}>{message.message}</Text>
        </View>
        </View>
      ))
    }
    </View>
  )
}

export default Massages

const styles = {
  chatrow: {
     width: '100%',          
    paddingHorizontal: 10,
  },
  messageContainer: {
    margin: 10, 
    padding: 10,
    borderRadius: 5,
    backgroundColor: '#f0f0f0',
    maxWidth: '75%',
  },
  messageText: {
    fontSize: 16,
    fontFamily: fonts.medium,
  },
   sender: {
    backgroundColor: '#90a4ffff',
    alignSelf: 'flex-end',   
  color: '#fff', 

  },

  receiver: {
    backgroundColor: '#e8edffff',
    alignSelf: 'flex-start',  
    
  },
}