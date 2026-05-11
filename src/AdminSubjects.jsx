import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  FlatList,
  StyleSheet,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { getFirestore, collection, addDoc, deleteDoc, doc, serverTimestamp, onSnapshot, query, orderBy } from '@react-native-firebase/firestore';

export default function AdminSubjects({ back }) {
  const [subjects, setSubjects] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Add subject form state
  const [subjectName, setSubjectName] = useState('');
  const [isAdding, setIsAdding] = useState(false);

  useEffect(() => {
    let unsubscribe = () => {};
    try {
      const db = getFirestore();
      const q = query(collection(db, 'subjects'), orderBy('createdAt', 'desc'));
      unsubscribe = onSnapshot(
        q,
        snapshot => {
          if (!snapshot) return;
          const data = snapshot.docs.map(docSnap => ({
            id: docSnap.id,
            ...docSnap.data(),
          }));
          setSubjects(data);
          setLoading(false);
        },
        error => {
          console.log('Error fetching subjects:', error);
          setLoading(false);
        }
      );
    } catch (e) {
      console.log('Firebase init error:', e);
      Alert.alert('Firebase Error', 'Native module missing or misconfigured.');
      setLoading(false);
    }

    return () => unsubscribe();
  }, []);

  const addSubject = async () => {
    if (!subjectName.trim()) {
      Alert.alert('Missing Info', 'Please enter a Subject Name.');
      return;
    }

    setIsAdding(true);
    try {
      const db = getFirestore();
      await addDoc(collection(db, 'subjects'), {
        name: subjectName.trim(),
        createdAt: serverTimestamp(),
      });
      setSubjectName('');
    } catch (error) {
      console.log('Error adding subject:', error);
      Alert.alert('Error', 'Could not add subject.');
    } finally {
      setIsAdding(false);
    }
  };

  const removeSubject = (id, name) => {
    Alert.alert('Remove Subject', `Are you sure you want to remove the subject "${name}"?`, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Remove',
        style: 'destructive',
        onPress: async () => {
          try {
            const db = getFirestore();
            await deleteDoc(doc(db, 'subjects', id));
          } catch (error) {
            console.log('Error removing subject:', error);
            Alert.alert('Error', 'Could not remove subject.');
          }
        },
      },
    ]);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Manage Subjects</Text>
      </View>

      {/* Add Subject Form */}
      <View style={styles.addForm}>
        <Text style={styles.formTitle}>Add New Subject</Text>
        <TextInput
          placeholder="Subject Name (e.g. Mathematics)"
          style={styles.input}
          value={subjectName}
          onChangeText={setSubjectName}
          placeholderTextColor="#aaa"
        />
        <Pressable
          style={[styles.addBtn, isAdding && styles.addBtnDisabled]}
          onPress={addSubject}
          disabled={isAdding}
        >
          <Text style={styles.addBtnText}>
            {isAdding ? 'Adding...' : '+ Add Subject'}
          </Text>
        </Pressable>
      </View>

      <Text style={styles.listTitle}>Active Subjects ({subjects.length})</Text>

      {loading ? (
        <ActivityIndicator size="large" color="#D97706" style={{ marginTop: 20 }} />
      ) : subjects.length === 0 ? (
        <Text style={styles.emptyText}>No subjects added yet.</Text>
      ) : (
        <FlatList
          data={subjects}
          keyExtractor={item => item.id}
          contentContainerStyle={{ paddingBottom: 20 }}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <View style={styles.cardIcon}>
                <Text style={{ fontSize: 20 }}>📚</Text>
              </View>
              <View style={styles.cardInfo}>
                <Text style={styles.subjectName}>{item.name}</Text>
              </View>
              <Pressable
                style={styles.removeBtn}
                onPress={() => removeSubject(item.id, item.name)}
              >
                <Text style={styles.removeBtnText}>Remove</Text>
              </Pressable>
            </View>
          )}
        />
      )}

      <Pressable onPress={back} style={styles.backBtn}>
        <Text style={styles.backBtnText}>← Back to Admin Portal</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F3F4F6', padding: 20, paddingTop: 40 },
  header: { marginBottom: 20 },
  headerTitle: { fontSize: 24, fontWeight: 'bold', color: '#1F2937' },
  
  addForm: {
    backgroundColor: '#fff', padding: 16, borderRadius: 12, marginBottom: 24,
    elevation: 3, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 5,
  },
  formTitle: { fontSize: 16, fontWeight: 'bold', color: '#374151', marginBottom: 12 },
  input: {
    borderWidth: 1, borderColor: '#E5E7EB', backgroundColor: '#F9FAFB',
    padding: 10, borderRadius: 8, marginBottom: 12, fontSize: 14, color: '#111827',
  },
  addBtn: { backgroundColor: '#D97706', padding: 12, borderRadius: 8, alignItems: 'center' },
  addBtnDisabled: { backgroundColor: '#FCD34D' },
  addBtnText: { color: '#fff', fontWeight: 'bold', fontSize: 15 },

  listTitle: { fontSize: 18, fontWeight: 'bold', color: '#1F2937', marginBottom: 12 },
  emptyText: { fontSize: 14, color: '#6B7280', fontStyle: 'italic' },
  
  card: {
    backgroundColor: '#fff', padding: 16, borderRadius: 12, marginBottom: 12,
    flexDirection: 'row', alignItems: 'center', elevation: 1,
  },
  cardIcon: {
    width: 40, height: 40, borderRadius: 20, backgroundColor: '#FEF3C7',
    justifyContent: 'center', alignItems: 'center', marginRight: 12,
  },
  cardInfo: { flex: 1 },
  subjectName: { fontSize: 16, fontWeight: 'bold', color: '#111827' },
  
  removeBtn: { paddingVertical: 6, paddingHorizontal: 12, borderRadius: 6, backgroundColor: '#FEE2E2' },
  removeBtnText: { color: '#DC2626', fontSize: 13, fontWeight: 'bold' },

  backBtn: { alignSelf: 'center', marginTop: 10, padding: 10 },
  backBtnText: { color: '#6B7280', fontSize: 14 },
});
