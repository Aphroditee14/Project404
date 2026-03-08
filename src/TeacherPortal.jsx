import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';

export default function TeacherPortal({ goAttendance, goModules, goQuiz, back }) {

  return (
    <View style={styles.container}>

      <Text style={styles.title}>Teacher Portal</Text>

      <Pressable style={styles.button} onPress={goAttendance}>
        <Text style={styles.text}>Take Attendance</Text>
      </Pressable>

      <Pressable style={styles.button} onPress={goModules}>
        <Text style={styles.text}>Add Module</Text>
      </Pressable>

      <Pressable style={styles.button} onPress={goQuiz}>
        <Text style={styles.text}>Generate Quiz</Text>
      </Pressable>

      <Pressable onPress={back}>
        <Text style={styles.back}>Logout</Text>
      </Pressable>

    </View>
  );
}

const styles = StyleSheet.create({
  container:{ flex:1, justifyContent:'center', alignItems:'center' },
  title:{ fontSize:24, marginBottom:30 },
  button:{ backgroundColor:'#4F46E5', padding:15, width:'70%', marginBottom:15, borderRadius:8 },
  text:{ color:'#fff', textAlign:'center', fontSize:16 },
  back:{ marginTop:20 }
});