import React from 'react';
import Svg, { Path } from 'react-native-svg';

const User = ({ size = 24, color = '#000', ...props }) => {
  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      {...props}
    >
      <Path
        fill={color}
        d="M12 12c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5m0 2c-3.33 0-10 1.67-10 5v3h20v-3c0-3.33-6.67-5-10-5"
      />
    </Svg>
  );
};

export default User;
