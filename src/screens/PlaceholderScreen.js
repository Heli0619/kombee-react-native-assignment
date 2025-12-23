import React from 'react';
import { View, Text } from 'react-native';

const PlaceholderScreen = ({ label }) => (
  <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
    <Text>{label}</Text>
  </View>
);

export default PlaceholderScreen;
