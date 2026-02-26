// Event details screen placeholder
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function EventDetailsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Event Details Screen - Coming Soon</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    fontSize: 18,
  },
});
