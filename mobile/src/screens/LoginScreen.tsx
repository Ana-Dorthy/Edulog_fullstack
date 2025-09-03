import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { Text, TextInput, Button, RadioButton } from 'react-native-paper';
import { login, register } from '../api/firebase'; // assuming you have both
import auth from '@react-native-firebase/auth';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [isSignup, setIsSignup] = useState(false); // toggle between login/signup
  const [role, setRole] = useState<'student' | 'teacher'>('student'); // default student

const onSubmit = async () => {
  setLoading(true); setError('');
  try {
    let userCred;
    if (isSignup) {
      // create account
      userCred = await register(email.trim(), password);
      const user = userCred.user;

      // call backend to set role
      await fetch("http://10.0.2.2:4000/auth/upsert", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          uid: user.uid,
          email: user.email,
          displayName: user.displayName || "",
          role,   // 👈 send role from radio button
          classId: null
        })
      });

      // 🔄 force refresh token so App.tsx sees the updated role immediately
      await user.getIdToken(true);

    } else {
      // login
      userCred = await login(email.trim(), password);
      const user = userCred.user;

      // also refresh token after login (in case role changed earlier)
      await user.getIdToken(true);
    }
  } catch (e: any) {
    setError(e.message);
  } finally {
    setLoading(false);
  }
};


  return (
    <View style={styles.container}>
      <Text variant="headlineLarge" style={{ marginBottom: 16 }}>EDULOG</Text>

      <TextInput
        label="Email"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        style={styles.input}
      />
      <TextInput
        label="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        style={styles.input}
      />

      {isSignup && (
        <View style={styles.roleContainer}>
          <Text style={{ marginBottom: 8 }}>Select Role:</Text>
          <RadioButton.Group onValueChange={setRole} value={role}>
            <View style={styles.radioRow}>
              <RadioButton value="student" />
              <Text>Student</Text>
            </View>
            <View style={styles.radioRow}>
              <RadioButton value="teacher" />
              <Text>Teacher</Text>
            </View>
          </RadioButton.Group>
        </View>
      )}

      {error ? <Text style={{ color: 'tomato' }}>{error}</Text> : null}

      <Button
        mode="contained"
        onPress={onSubmit}
        loading={loading}
        style={{ marginTop: 8 }}
      >
        {isSignup ? "Sign Up" : "Login"}
      </Button>

      <Button
        onPress={() => setIsSignup(!isSignup)}
        style={{ marginTop: 8 }}
      >
        {isSignup ? "Already have an account? Login" : "New user? Sign Up"}
      </Button>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24, backgroundColor: '#F5F6FA' },
  input: { width: '100%', marginVertical: 8 },
  roleContainer: { marginTop: 16, alignItems: 'flex-start', width: '100%' },
  radioRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 4 },
});
