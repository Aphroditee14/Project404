import React from 'react';
import { View, Text, TextInput, Pressable, StyleSheet } from 'react-native';

export default function TeacherLogin({ back, goPortal }) {

  return (
    <View style={styles.container}>

      <Text style={styles.title}>Teacher Login</Text>

      <TextInput
        placeholder="Teacher ID"
        style={styles.input}
      />

      <TextInput
        placeholder="Password"
        secureTextEntry
        style={styles.input}
      />

      <Pressable style={styles.button} onPress={goPortal}>
        <Text style={styles.buttonText}>Login</Text>
      </Pressable>

      <Pressable onPress={back}>
        <Text style={styles.back}>Back</Text>
      </Pressable>

    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, justifyContent:'center', alignItems:'center' },
  title: { fontSize:24, marginBottom:20 },
  input: { width:'70%', borderWidth:1, padding:10, marginBottom:15 },
  button: { backgroundColor:'#4F46E5', padding:12, borderRadius:8 },
  buttonText: { color:'#fff' },
  back: { marginTop:15 }
});