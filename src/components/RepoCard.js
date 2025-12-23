import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const RepoCard = ({ title, description }) => (
  <View style={styles.card}>
    <Text style={styles.title}>{title}</Text>
    <Text>{description}</Text>
  </View>
);

const styles = StyleSheet.create({
  card: {
    padding: 12,
    marginVertical: 6,
    backgroundColor: '#fff',
    borderRadius: 8,
    elevation: 2,
  },
  title: {
    fontWeight: 'bold',
  },
});

export default RepoCard;
