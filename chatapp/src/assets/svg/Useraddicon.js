import React from 'react';
import Svg, { Path, G } from 'react-native-svg';

const UserAddIcon = ({ size = 30, color = '#000' }) => {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <G fill="none">
        <Path d="M24 0v24H0V0h24Z" />
        <Path d="M12.593 23.258l-.011.002l-.071.035l-.02.004l-.014-.004l-.071-.035c-.01-.004-.019-.001-.024.005l-.004.01l-.017.428l.005.02l.01.013l.104.074l.015.004l.012-.004l.104-.074l.012-.016l.004-.017l-.017-.427c-.002-.01-.009-.017-.017-.018Z" />
        <Path d="M11.878 23.147a.023.023 0 0 0-.027.006l-.006.014l-.034.614c0 .012.007.02.017.024l.015-.002l.201-.093l.01-.008l.004-.011l.017-.43l-.003-.012l-.01-.01l-.184-.092Z" />
      </G>

      <Path
        fill={color}
        d="M16 14a5 5 0 0 1 5 5v1a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-1a5 5 0 0 1 5-5h8Zm4-6a1 1 0 0 1 1 1v1h1a1 1 0 1 1 0 2h-1v1a1 1 0 1 1-2 0v-1h-1a1 1 0 1 1 0-2h1V9a1 1 0 0 1 1-1Zm-8-6a5 5 0 1 1 0 10a5 5 0 0 1 0-10Z"
      />
    </Svg>
  );
};

export default UserAddIcon;
