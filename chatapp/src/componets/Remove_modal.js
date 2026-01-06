import React from "react";
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Pressable
} from "react-native";

import WarningIcon from "../assets/svg/Warning";
import { fonts } from "../style/font";

import removeuser from '../api/Removeuser_api'
import { useNavigation } from "@react-navigation/native";

const RemoveuserModal = ({
  visible,
  message = "Are you sure you want to remove this friend?",
  onClose,
  confirmText = "Remove",
  cancelText = "Cancel",
  userid,
}) => {
    const navigation=useNavigation();

    const userremove=async()=>{
        const result=await removeuser(userid)
        if(result.success){
            navigation.goBack();
        }
    }
  return (
    <Modal
      transparent
      animationType="fade"
      visible={visible}
      onRequestClose={onClose}
    >
      <Pressable style={styles.overlay} onPress={onClose}>
        <Pressable
          style={styles.modalBox}
          onPress={() => {}}
        >
          <View style={styles.icon}>
            <WarningIcon />
          </View>

          <Text style={styles.message}>{message}</Text>

          <View style={styles.buttonRow}>
            <TouchableOpacity
              style={styles.cancelBtn}
              onPress={onClose}
              activeOpacity={0.7}
            >
              <Text style={styles.cancelText}>{cancelText}</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.confirmBtn}
              onPress={userremove}
              activeOpacity={0.7}
            >
              <Text style={styles.confirmText}>{confirmText}</Text>
            </TouchableOpacity>
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
};

export default RemoveuserModal;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.55)",
    justifyContent: "center",
    alignItems: "center",
  },

  modalBox: {
    width: "82%",
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 22,
    alignItems: "center",
    elevation: 8,
    borderTopWidth: 5,
    borderTopColor: "#5170FF",
  },


  icon: {
    marginBottom: 12,
  },

  message: {
    fontSize: 17,
    color: "#111",
    textAlign: "center",
    marginBottom: 24,
    fontFamily: fonts.medium,
  },

  buttonRow: {
    flexDirection: "row",
    width: "100%",
    justifyContent: "space-between",
    gap: 12,
  },

  cancelBtn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#ccc",
    alignItems: "center",
  },

  confirmBtn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: "center",
    backgroundColor: "#5170FF",
  },



  cancelText: {
    fontSize: 15,
    color: "#333",
    fontFamily: fonts.medium,
  },

  confirmText: {
    fontSize: 15,
    color: "#fff",
    fontFamily: fonts.bold,
  },
});
