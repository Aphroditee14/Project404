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

export default function TeacherLogin({ back, goPortal }) {
  const [id, setId] = useState('');
  const [pass, setPass] = useState('');
  const [otp, setOtp] = useState('');
  const [genOtp, setGenOtp] = useState('');
  const [showOtp, setShowOtp] = useState(false);
  const [showPass, setShowPass] = useState(false);

  const sendOtp = () => {
    if (!id || !pass) {
      Alert.alert('Missing Info', 'Please enter your Teacher ID and Password');
      return;
    }
    const o = Math.floor(1000 + Math.random() * 9000).toString();
    setGenOtp(o);
    setShowOtp(true);
    Alert.alert('OTP Sent', `Your OTP is ${o}`);
  };

  const verifyOtp = () => {
    if (otp === genOtp) {
      Alert.alert('Success', 'Login Successful');
      goPortal();
    } else {
      Alert.alert('Invalid OTP', 'The OTP you entered is incorrect. Please try again.');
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
            <Text style={styles.iconText}>👨‍🏫</Text>
          </View>
          <Text style={styles.title}>Teacher Login</Text>
          <Text style={styles.subtitle}>Welcome back! Please sign in to continue.</Text>
        </View>

        {/* Card */}
        <View style={styles.card}>

          {/* Step indicator */}
          <View style={styles.steps}>
            <View style={[styles.step, styles.stepActive]}>
              <Text style={styles.stepText}>1</Text>
            </View>
            <View style={[styles.stepLine, showOtp && styles.stepLineDone]} />
            <View style={[styles.step, showOtp && styles.stepActive]}>
              <Text style={styles.stepText}>2</Text>
            </View>
          </View>
          <View style={styles.stepLabels}>
            <Text style={styles.stepLabel}>Credentials</Text>
            <Text style={styles.stepLabel}>Verify OTP</Text>
          </View>

          {!showOtp ? (
            <>
              <Text style={styles.label}>Teacher ID</Text>
              <TextInput
                placeholder="Enter your Teacher ID"
                style={styles.input}
                value={id}
                onChangeText={setId}
                placeholderTextColor="#aaa"
              />

              <Text style={styles.label}>Password</Text>
              <View style={styles.passwordRow}>
                <TextInput
                  placeholder="Enter your password"
                  style={[styles.input, styles.passwordInput]}
                  secureTextEntry={!showPass}
                  value={pass}
                  onChangeText={setPass}
                  placeholderTextColor="#aaa"
                />
                <Pressable style={styles.eyeBtn} onPress={() => setShowPass(!showPass)}>
                  <Text style={styles.eyeText}>{showPass ? '🙈' : '👁️'}</Text>
                </Pressable>
              </View>

              <Pressable style={styles.button} onPress={sendOtp}>
                <Text style={styles.buttonText}>Send OTP →</Text>
              </Pressable>
            </>
          ) : (
            <>
              <View style={styles.otpInfo}>
                <Text style={styles.otpInfoText}>
                  A 4-digit OTP has been sent. Please enter it below.
                </Text>
              </View>

              <Text style={styles.label}>Enter OTP</Text>
              <TextInput
                placeholder="- - - -"
                style={[styles.input, styles.otpInput]}
                keyboardType="numeric"
                maxLength={4}
                value={otp}
                onChangeText={setOtp}
                placeholderTextColor="#aaa"
              />

              <Pressable style={styles.button} onPress={verifyOtp}>
                <Text style={styles.buttonText}>Verify & Login →</Text>
              </Pressable>

              <Pressable onPress={() => { setShowOtp(false); setOtp(''); }}>
                <Text style={styles.resend}>← Go back and resend OTP</Text>
              </Pressable>
            </>
          )}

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
  steps: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  step: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#E5E7EB',
    justifyContent: 'center',
    alignItems: 'center',
  },
  stepActive: {
    backgroundColor: '#4F46E5',
  },
  stepText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  stepLine: {
    flex: 1,
    height: 3,
    backgroundColor: '#E5E7EB',
    marginHorizontal: 8,
  },
  stepLineDone: {
    backgroundColor: '#4F46E5',
  },
  stepLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
    paddingHorizontal: 8,
  },
  stepLabel: {
    fontSize: 12,
    color: '#6B7280',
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
  otpInfo: {
    backgroundColor: '#EEF2FF',
    borderRadius: 8,
    padding: 12,
    marginBottom: 16,
  },
  otpInfoText: {
    color: '#4F46E5',
    fontSize: 13,
    textAlign: 'center',
  },
  otpInput: {
    textAlign: 'center',
    fontSize: 24,
    fontWeight: 'bold',
    letterSpacing: 8,
  },
  button: {
    backgroundColor: '#4F46E5',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 4,
    elevation: 2,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  resend: {
    textAlign: 'center',
    marginTop: 16,
    color: '#6B7280',
    fontSize: 13,
  },
  back: {
    textAlign: 'center',
    color: '#6B7280',
    fontSize: 14,
  },
});