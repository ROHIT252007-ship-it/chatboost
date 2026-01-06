import React from "react";
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  StyleSheet
} from "react-native";

import WarningIcon from "../assets/svg/Warning";
import { fonts } from "../style/font";

const ValidationModal = ({
  visible,
  message,
  onClose,
  buttonText = "OK",
  type = "warning" // future ready
}) => {
  return (
    <Modal
      transparent
      animationType="fade"
      visible={visible}
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={[
          styles.modalBox,
          type === "warning" && styles.warningBox
        ]}>
          
         
          <View style={styles.icon}><WarningIcon /></View>


          <Text style={styles.message}>{message}</Text>

          <TouchableOpacity
            style={[
              styles.button,
              type === "warning" && styles.warningBtn
            ]}
            onPress={onClose}
          >
            <Text style={styles.buttonText}>{buttonText}</Text>
          </TouchableOpacity>

        </View>
      </View>
    </Modal>
  );
};

export default ValidationModal;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center"
  },

  modalBox: {
    width: "80%",
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 22,
    alignItems: "center",
    elevation: 6
  },

  warningBox: {
    borderTopWidth: 5,
    borderTopColor: "#5170FF" // yellow
  },

  icon: {
    fontSize: 40,
    marginBottom: 10
  },

  message: {
    fontSize: 17,
    color: "#000000",
    textAlign: "center",
    marginBottom: 20,
    fontFamily:fonts.medium
  },

  button: {
    paddingVertical: 10,
    paddingHorizontal: 30,
    borderRadius: 8
  },

  warningBtn: {
    backgroundColor: "#5170FF"
  },

  buttonText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#fff"
  }
});
