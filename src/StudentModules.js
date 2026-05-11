import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, StyleSheet, ActivityIndicator, Pressable, Alert } from 'react-native';
import { getFirestore, collection, query, orderBy, onSnapshot } from '@react-native-firebase/firestore';

export default function StudentModules({ back }) {
  const [modules, setModules] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let unsubscribe = () => {};
    try {
      const db = getFirestore();
      const q = query(collection(db, 'modules'), orderBy('createdAt', 'desc'));

      unsubscribe = onSnapshot(
        q,
        snapshot => {
          if (!snapshot) return;
          const data = snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data(),
          }));
          setModules(data);
          setLoading(false);
        },
        error => {
          console.log('Error fetching modules:', error);
          setLoading(false);
        }
      );
    } catch (e) {
      console.log('Firebase init error:', e);
      Alert.alert("Firebase Error", "Firebase native module is missing. Please stop the terminal, clear some disk space, and run 'npm run android' again.");
      setLoading(false);
    }

    return () => unsubscribe();
  }, []);

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#4F46E5" />
        <Text>Loading modules...</Text>
      </View>
    );
  }

  if (modules.length === 0) {
    return (
      <View style={styles.centered}>
        <Text style={styles.empty}>No modules available yet</Text>
        <Pressable onPress={back}>
          <Text style={styles.back}>Back</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Modules</Text>

      <FlatList
        data={modules}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.moduleTitle}>{item.title}</Text>
            <Text style={styles.moduleContent}>{item.content}</Text>
          </View>
        )}
      />

      <Pressable onPress={back}>
        <Text style={styles.back}>Back</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  centered: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 24, marginBottom: 20, textAlign: 'center' },
  card: { backgroundColor: '#f3f4f6', padding: 15, borderRadius: 8, marginBottom: 15 },
  moduleTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 8 },
  moduleContent: { fontSize: 14, color: '#374151' },
  empty: { fontSize: 16, color: '#6b7280', marginBottom: 20 },
  back: { textAlign: 'center', marginTop: 10, marginBottom: 20 },
});