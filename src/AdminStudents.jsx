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

export default function AdminStudents({ back }) {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Add student form state
  const [studentName, setStudentName] = useState('');
  const [studentId, setStudentId] = useState('');
  const [isAdding, setIsAdding] = useState(false);

  useEffect(() => {
    let unsubscribe = () => {};
    try {
      const db = getFirestore();
      const q = query(collection(db, 'students'), orderBy('createdAt', 'desc'));
      unsubscribe = onSnapshot(
        q,
        snapshot => {
          if (!snapshot) return;
          const data = snapshot.docs.map(docSnap => ({
            id: docSnap.id,
            ...docSnap.data(),
          }));
          setStudents(data);
          setLoading(false);
        },
        error => {
          console.log('Error fetching students:', error);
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

  const addStudent = async () => {
    if (!studentName.trim() || !studentId.trim()) {
      Alert.alert('Missing Info', 'Please enter both Name and Student ID.');
      return;
    }

    setIsAdding(true);
    try {
      const db = getFirestore();
      await addDoc(collection(db, 'students'), {
        name: studentName.trim(),
        studentId: studentId.trim(),
        createdAt: serverTimestamp(),
      });
      setStudentName('');
      setStudentId('');
    } catch (error) {
      console.log('Error adding student:', error);
      Alert.alert('Error', 'Could not add student.');
    } finally {
      setIsAdding(false);
    }
  };

  const removeStudent = (id, name) => {
    Alert.alert('Remove Student', `Are you sure you want to remove ${name}?`, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Remove',
        style: 'destructive',
        onPress: async () => {
          try {
            const db = getFirestore();
            await deleteDoc(doc(db, 'students', id));
          } catch (error) {
            console.log('Error removing student:', error);
            Alert.alert('Error', 'Could not remove student.');
          }
        },
      },
    ]);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Manage Students</Text>
      </View>

      {/* Add Student Form */}
      <View style={styles.addForm}>
        <Text style={styles.formTitle}>Add New Student</Text>
        <TextInput
          placeholder="Student Full Name"
          style={styles.input}
          value={studentName}
          onChangeText={setStudentName}
          placeholderTextColor="#aaa"
        />
        <TextInput
          placeholder="Unique Student ID (e.g. S12345)"
          style={styles.input}
          value={studentId}
          onChangeText={setStudentId}
          placeholderTextColor="#aaa"
          autoCapitalize="none"
        />
        <Pressable
          style={[styles.addBtn, isAdding && styles.addBtnDisabled]}
          onPress={addStudent}
          disabled={isAdding}
        >
          <Text style={styles.addBtnText}>
            {isAdding ? 'Adding...' : '+ Add Student'}
          </Text>
        </Pressable>
      </View>

      <Text style={styles.listTitle}>Enrolled Students ({students.length})</Text>

      {loading ? (
        <ActivityIndicator size="large" color="#DC2626" style={{ marginTop: 20 }} />
      ) : students.length === 0 ? (
        <Text style={styles.emptyText}>No students added yet.</Text>
      ) : (
        <FlatList
          data={students}
          keyExtractor={item => item.id}
          contentContainerStyle={{ paddingBottom: 20 }}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <View style={styles.cardIcon}>
                <Text style={{ fontSize: 20 }}>🎓</Text>
              </View>
              <View style={styles.cardInfo}>
                <Text style={styles.studentName}>{item.name}</Text>
                <Text style={styles.studentId}>ID: {item.studentId}</Text>
              </View>
              <Pressable
                style={styles.removeBtn}
                onPress={() => removeStudent(item.id, item.name)}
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
  addBtn: { backgroundColor: '#2563EB', padding: 12, borderRadius: 8, alignItems: 'center' },
  addBtnDisabled: { backgroundColor: '#93C5FD' },
  addBtnText: { color: '#fff', fontWeight: 'bold', fontSize: 15 },

  listTitle: { fontSize: 18, fontWeight: 'bold', color: '#1F2937', marginBottom: 12 },
  emptyText: { fontSize: 14, color: '#6B7280', fontStyle: 'italic' },
  
  card: {
    backgroundColor: '#fff', padding: 16, borderRadius: 12, marginBottom: 12,
    flexDirection: 'row', alignItems: 'center', elevation: 1,
  },
  cardIcon: {
    width: 40, height: 40, borderRadius: 20, backgroundColor: '#EFF6FF',
    justifyContent: 'center', alignItems: 'center', marginRight: 12,
  },
  cardInfo: { flex: 1 },
  studentName: { fontSize: 16, fontWeight: 'bold', color: '#111827' },
  studentId: { fontSize: 13, color: '#6B7280', marginTop: 2 },
  
  removeBtn: { paddingVertical: 6, paddingHorizontal: 12, borderRadius: 6, backgroundColor: '#FEE2E2' },
  removeBtnText: { color: '#DC2626', fontSize: 13, fontWeight: 'bold' },

  backBtn: { alignSelf: 'center', marginTop: 10, padding: 10 },
  backBtnText: { color: '#6B7280', fontSize: 14 },
});
