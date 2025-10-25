import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Button, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function SignIn() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <View style={{ flex: 1, justifyContent: 'center', padding: 20 }}>
      <TouchableOpacity onPress={() => router.back()}>
        <Text style={{ fontSize: 24, color: 'red', fontWeight: 'bold' }}>{'<'} Back</Text>
      </TouchableOpacity>

      <Text style={{ fontSize: 28, textAlign: 'center', marginBottom: 20, color: 'red', fontWeight: 'bold' }}>
        Sign In
      </Text>

      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        style={{ borderWidth: 1, padding: 10, marginBottom: 10 }}
      />

      <TextInput
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        style={{ borderWidth: 1, padding: 10, marginBottom: 20 }}
      />

      <Button title="Sign In" color="red" onPress={() => alert('Signed In!')} />

      <TouchableOpacity
        onPress={() => alert('Facebook sign-in')}
        style={{
          marginTop: 20,
          backgroundColor: '#3b5998',
          padding: 12,
          borderRadius: 5,
        }}
      >
        <Text style={{ textAlign: 'center', color: 'white', fontWeight: 'bold', fontSize: 16 }}>
          Sign in with Facebook
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => alert('Google sign-in')}
        style={{
          marginTop: 10,
          backgroundColor: 'white',
          padding: 12,
          borderRadius: 5,
          borderWidth: 1,
          borderColor: '#ccc',
        }}
      >
        <Text style={{ textAlign: 'center', color: 'black', fontWeight: 'bold', fontSize: 16 }}>
          Sign in with Google
        </Text>
      </TouchableOpacity>
    </View>
  );
}
