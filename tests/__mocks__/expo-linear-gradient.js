import React from 'react';
import { View } from 'react-native';

const LinearGradient = ({ children, colors, style, ...props }) => (
  <View style={style} testID="gradient" {...props}>
    {children}
  </View>
);

LinearGradient.propTypes = {
  children: () => null,
  colors: () => null,
  style: () => null,
};

LinearGradient.defaultProps = {
  children: null,
  colors: [],
  style: {},
};

export { LinearGradient };
export default LinearGradient;
