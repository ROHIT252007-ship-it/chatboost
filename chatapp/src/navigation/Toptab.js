import { View, Text } from 'react-native';
import React from 'react';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import Chats from '../screens/Chats';
import Inviteuser from '../screens/Inviteuser';
import { fonts } from '../style/font';

const Top = createMaterialTopTabNavigator();
const Toptab = () => {
  return (
    <Top.Navigator
      screenOptions={{
        tabBarActiveTintColor: '#5170FF',
        tabBarInactiveTintColor: '#b0bdf6ff',
        // tabBarContentContainerStyle: {
        //   justifyContent: 'center',
        // },

        tabBarItemStyle: {
        //   width: 100, // tab ka width
          alignItems: 'center',
        },

        tabBarIndicatorStyle: {
          backgroundColor: '#5170ff',
          height: 4,
          borderRadius: 50,
        },
        tabBarLabelStyle: { fontFamily: fonts.semiBold, textTransform: 'none',  fontSize:16},
        // tabBarScrollEnabled: true,
      }}
    >
      <Top.Screen name="Chats" component={Chats} />
      <Top.Screen name="Invite user" component={Inviteuser} />
    </Top.Navigator>
  );
};

export default Toptab;
