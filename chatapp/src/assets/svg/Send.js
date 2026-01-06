import React from "react";
import { View } from "react-native";
import Svg, { Path } from "react-native-svg";

const SendIcon = ({
  size = 28,
  color = "#fff",
  bgColor = "#5170FF",
  width = 50,
  height = 50,
  borderRadius = 10,
  
}) => {
  return (
    <View
      style={{
        width: width,
        height: height,
        backgroundColor: bgColor,
        borderRadius: borderRadius,
        justifyContent: "center",
        alignItems: "center"
      }}
    >
      <Svg width={size} height={size} viewBox="0 0 24 24">
        <Path
          fill={color}
          d="M3 20V4l19 8zm2-3l11.85-5L5 7v3.5l6 1.5l-6 1.5z"
        />
      </Svg>
    </View>
  );
};

export default SendIcon;
