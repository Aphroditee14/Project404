import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';

export default function AdminLogin({ back, goPortal }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);

  const handleLogin = () => {
    if (!username || !password) {
      Alert.alert('Missing Info', 'Please enter your Admin Username and Password');
      return;
    }

    // Default hardcoded admin credentials for demo purposes
    if (username.toLowerCase() === 'admin' && password === 'admin123') {
      goPortal();
    } else {
      Alert.alert('Authentication Failed', 'Invalid admin credentials.');
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.wrapper}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.iconCircle}>
            <Text style={styles.iconText}>🛡️</Text>
          </View>
          <Text style={styles.title}>Admin Login</Text>
          <Text style={styles.subtitle}>Secure access for platform administrators.</Text>
        </View>

        {/* Card */}
        <View style={styles.card}>
          <Text style={styles.label}>Admin Username</Text>
          <TextInput
            placeholder="e.g. admin"
            style={styles.input}
            value={username}
            onChangeText={setUsername}
            placeholderTextColor="#aaa"
            autoCapitalize="none"
          />

          <Text style={styles.label}>Password</Text>
          <View style={styles.passwordRow}>
            <TextInput
              placeholder="Enter your password"
              style={[styles.input, styles.passwordInput]}
              secureTextEntry={!showPass}
              value={password}
              onChangeText={setPassword}
              placeholderTextColor="#aaa"
            />
            <Pressable style={styles.eyeBtn} onPress={() => setShowPass(!showPass)}>
              <Text style={styles.eyeText}>{showPass ? '🙈' : '👁️'}</Text>
            </Pressable>
          </View>

          <Pressable style={styles.button} onPress={handleLogin}>
            <Text style={styles.buttonText}>Login to Dashboard →</Text>
          </Pressable>
        </View>

        <Pressable onPress={back}>
          <Text style={styles.back}>← Back to Home</Text>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  wrapper: { flex: 1, backgroundColor: '#F3F4F6' },
  scroll: { flexGrow: 1, justifyContent: 'center', padding: 24 },
  header: { alignItems: 'center', marginBottom: 24 },
  iconCircle: {
    width: 72, height: 72, borderRadius: 36, backgroundColor: '#FEF2F2',
    justifyContent: 'center', alignItems: 'center', marginBottom: 12,
  },
  iconText: { fontSize: 36 },
  title: { fontSize: 26, fontWeight: 'bold', color: '#1F2937', marginBottom: 6 },
  subtitle: { fontSize: 14, color: '#6B7280', textAlign: 'center' },
  card: {
    backgroundColor: '#fff', borderRadius: 16, padding: 24, elevation: 4,
    shadowColor: '#000', shadowOpacity: 0.08, shadowRadius: 8, marginBottom: 20,
  },
  label: { fontSize: 14, fontWeight: '600', color: '#374151', marginBottom: 6 },
  input: {
    borderWidth: 1, borderColor: '#E5E7EB', backgroundColor: '#F9FAFB',
    padding: 12, borderRadius: 10, marginBottom: 16, fontSize: 15, color: '#111827',
  },
  passwordRow: { position: 'relative' },
  passwordInput: { paddingRight: 48 },
  eyeBtn: { position: 'absolute', right: 12, top: 12 },
  eyeText: { fontSize: 18 },
  button: {
    backgroundColor: '#DC2626', padding: 14, borderRadius: 10,
    alignItems: 'center', elevation: 2, marginTop: 10
  },
  buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  back: { textAlign: 'center', color: '#6B7280', fontSize: 14 },
});
