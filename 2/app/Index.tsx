import { useRouter } from 'expo-router';
import React from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';

export default function HomeScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Say hello to your new app</Text>

      <View style={styles.button}>
        <Button title="Log In" color="red" onPress={() => router.push('/login')} />
      </View>

      <View style={styles.button}>
        <Button title="Sign Up" color="red" onPress={() => router.push('/signup')} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  title: { fontSize: 28, marginBottom: 30, textAlign: 'center', color: 'red', fontWeight: 'bold' },
  button: { width: '100%', marginVertical: 5 },
});
