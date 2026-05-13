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
import ReactNativeBiometrics from 'react-native-biometrics';
import { getFirestore, collection, query, where, getDocs } from '@react-native-firebase/firestore';

const rnBiometrics = new ReactNativeBiometrics({ allowDeviceCredentials: true });

export default function StudentLogin({ back, goPortal }) {
  const [studentId, setStudentId] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!studentId || !password) {
      Alert.alert('Missing Info', 'Please enter your Student ID and Password');
      return;
    }

    setLoading(true);

    try {
      // 1. Verify if student exists in the database
      const db = getFirestore();
      const q = query(
        collection(db, 'students'),
        where('studentId', '==', studentId.trim())
      );
      const studentDoc = await getDocs(q);

      if (studentDoc.empty) {
        Alert.alert(
          'Access Denied',
          'This Student ID is not registered in the system. Please contact an Administrator.'
        );
        setLoading(false);
        return;
      }

      const studentData = studentDoc.docs[0].data();
      const actualName = studentData.name || studentId;

      // 2. Validate password against Firestore record
      // NOTE: In production, passwords should be hashed (e.g. bcrypt). Never store plain text.
      if (studentData.password && studentData.password !== password) {
        Alert.alert('Access Denied', 'Incorrect password. Please try again.');
        setLoading(false);
        return;
      }

      // 3. Safely check biometric availability — wrapped in its own try/catch
      //    to prevent a native crash from closing the app
      let biometricAvailable = false;
      try {
        const { available } = await rnBiometrics.isSensorAvailable();
        biometricAvailable = available;
      } catch (bioCheckError) {
        // Biometrics module failed to initialise — treat as unavailable
        console.log('Biometric sensor check failed:', bioCheckError);
        biometricAvailable = false;
      }

      // 4. If biometrics not available, go straight to portal
      if (!biometricAvailable) {
        goPortal(actualName);
        return;
      }

      // 5. Prompt biometric — wrapped in its own try/catch
      //    On Android, cancellation often throws instead of returning success: false
      let biometricSuccess = false;
      try {
        const { success } = await rnBiometrics.simplePrompt({
          promptMessage: 'Scan your face or fingerprint to log in',
          cancelButtonText: 'Cancel',
        });
        biometricSuccess = success;
      } catch (bioPromptError) {
        console.log('Biometric prompt error:', bioPromptError);
        // Treat thrown error as a failed / cancelled attempt
        biometricSuccess = false;
      }

      if (biometricSuccess) {
        goPortal(actualName);
      } else {
        Alert.alert(
          'Authentication Failed',
          'Biometric not recognised or was cancelled. Please try again.'
        );
      }
    } catch (error) {
      // Log the real error so you can debug it in the console
      console.log('Login error:', JSON.stringify(error));
      Alert.alert(
        'Error',
        'Something went wrong during login. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.wrapper}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.scroll}
        keyboardShouldPersistTaps="handled"
      >
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.iconCircle}>
            <Text style={styles.iconText}>🎓</Text>
          </View>
          <Text style={styles.title}>Student Login</Text>
          <Text style={styles.subtitle}>
            Verify your identity to access your portal.
          </Text>
        </View>

        {/* Card */}
        <View style={styles.card}>
          <Text style={styles.label}>Student ID</Text>
          <TextInput
            placeholder="Enter your Student ID"
            style={styles.input}
            value={studentId}
            onChangeText={setStudentId}
            placeholderTextColor="#aaa"
            autoCapitalize="none"
            autoCorrect={false}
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
              autoCapitalize="none"
              autoCorrect={false}
            />
            <Pressable
              style={styles.eyeBtn}
              onPress={() => setShowPass(!showPass)}
            >
              <Text style={styles.eyeText}>{showPass ? '🙈' : '👁️'}</Text>
            </Pressable>
          </View>

          {/* Biometric info box */}
          <View style={styles.biometricInfo}>
            <Text style={styles.biometricIcon}>🔐</Text>
            <Text style={styles.biometricText}>
              After entering your credentials, you will be asked to verify
              using Face ID or Fingerprint.
            </Text>
          </View>

          <Pressable
            style={[styles.button, loading && styles.buttonDisabled]}
            onPress={handleLogin}
            disabled={loading}
          >
            <Text style={styles.buttonText}>
              {loading ? 'Verifying...' : 'Login with Biometrics →'}
            </Text>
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
  wrapper: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },
  scroll: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 24,
  },
  header: {
    alignItems: 'center',
    marginBottom: 24,
  },
  iconCircle: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: '#EEF2FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  iconText: {
    fontSize: 36,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 24,
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 6,
  },
  input: {
    borderWidth: 1,
    borderColor: '#E5E7EB',
    backgroundColor: '#F9FAFB',
    padding: 12,
    borderRadius: 10,
    marginBottom: 16,
    fontSize: 15,
    color: '#111827',
  },
  passwordRow: {
    position: 'relative',
  },
  passwordInput: {
    paddingRight: 48,
  },
  eyeBtn: {
    position: 'absolute',
    right: 12,
    top: 12,
  },
  eyeText: {
    fontSize: 18,
  },
  biometricInfo: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#EEF2FF',
    borderRadius: 10,
    padding: 12,
    marginBottom: 20,
    gap: 8,
  },
  biometricIcon: {
    fontSize: 20,
  },
  biometricText: {
    flex: 1,
    fontSize: 13,
    color: '#4F46E5',
    lineHeight: 18,
  },
  button: {
    backgroundColor: '#4F46E5',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
    elevation: 2,
  },
  buttonDisabled: {
    backgroundColor: '#A5B4FC',
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  back: {
    textAlign: 'center',
    color: '#6B7280',
    fontSize: 14,
  },
});
