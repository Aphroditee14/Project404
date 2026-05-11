import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  Alert,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { getFirestore, collection, addDoc, serverTimestamp, onSnapshot, query, orderBy } from '@react-native-firebase/firestore';
export default function TeacherModules({ back }) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);

  // Subjects state
  const [subjects, setSubjects] = useState([]);
  const [selectedSubject, setSelectedSubject] = useState(null);

  React.useEffect(() => {
    let unsubscribe = () => { };
    try {
      const db = getFirestore();
      unsubscribe = onSnapshot(
        query(collection(db, 'subjects'), orderBy('createdAt', 'desc')),
        snapshot => {
          if (!snapshot) return;
          const data = snapshot.docs.map(doc => ({
            id: doc.id,
            name: doc.data().name,
          }));
          setSubjects(data);
          if (data.length > 0 && !selectedSubject) {
            setSelectedSubject(data[0]);
          }
        },
        error => {
          console.log('Error fetching subjects:', error);
          setLoading(false);
        }
      );
    } catch (e) {
      console.log('Firebase init error:', e);
      Alert.alert('Firebase Error', 'Could not connect to Firebase.');
    }
    return () => unsubscribe();
  }, []);

  const addModule = async () => {
    if (!title.trim() || !content.trim()) {
      Alert.alert('Missing Info', 'Please fill in both title and content');
      return;
    }
    if (!selectedSubject) {
      Alert.alert('Missing Subject', 'Please select a subject for this module.');
      return;
    }

    try {
      setLoading(true);
      const db = getFirestore();
      await addDoc(collection(db, 'modules'), {
        title,
        content,
        subjectId: selectedSubject.id,
        subjectName: selectedSubject.name,
        createdAt: serverTimestamp(),
      });
      Alert.alert('✅ Success', 'Module added successfully!');
      setTitle('');
      setContent('');
    } catch (error) {
      console.log('Firestore error:', JSON.stringify(error));
      Alert.alert('Error', error.message || 'Failed to add module');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.wrapper}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={styles.header}>
        <View style={styles.iconCircle}>
          <Text style={styles.iconText}>📚</Text>
        </View>
        <Text style={styles.title}>Add Module</Text>
        <Text style={styles.subtitle}>Share study material with your students</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
        <View style={styles.card}>

          <Text style={styles.label}>Select Subject</Text>
          {subjects.length === 0 ? (
            <Text style={{ color: '#EF4444', marginBottom: 16 }}>No subjects available. Ask an Admin to add some.</Text>
          ) : (
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 16 }}>
              {subjects.map(sub => {
                const isSelected = selectedSubject?.id === sub.id;
                return (
                  <Pressable
                    key={sub.id}
                    style={[styles.subjectChip, isSelected && styles.subjectChipSelected]}
                    onPress={() => setSelectedSubject(sub)}
                  >
                    <Text style={[styles.subjectChipText, isSelected && styles.subjectChipTextSelected]}>
                      {sub.name}
                    </Text>
                  </Pressable>
                );
              })}
            </ScrollView>
          )}

          <Text style={styles.label}>Module Title</Text>
          <TextInput
            placeholder="e.g. Introduction to Algebra"
            style={styles.input}
            value={title}
            onChangeText={setTitle}
            placeholderTextColor="#aaa"
          />

          <Text style={styles.label}>Module Content</Text>
          <TextInput
            placeholder="Write the module content here..."
            style={[styles.input, styles.textArea]}
            value={content}
            onChangeText={setContent}
            multiline
            numberOfLines={6}
            textAlignVertical="top"
            placeholderTextColor="#aaa"
          />

          <View style={styles.infoBox}>
            <Text style={styles.infoIcon}>💡</Text>
            <Text style={styles.infoText}>
              Once added, this module will be instantly visible to all students.
            </Text>
          </View>

          <Pressable
            style={[styles.button, loading && styles.buttonDisabled]}
            onPress={addModule}
            disabled={loading}
          >
            <Text style={styles.buttonText}>
              {loading ? 'Publishing...' : '📤 Publish Module'}
            </Text>
          </Pressable>

        </View>

        <Pressable onPress={back}>
          <Text style={styles.back}>← Back to Portal</Text>
        </Pressable>

      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  wrapper: { flex: 1, backgroundColor: '#F3F4F6' },
  header: {
    backgroundColor: '#1E1B4B',
    paddingTop: 60,
    paddingBottom: 30,
    alignItems: 'center',
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
  },
  iconCircle: {
    width: 64, height: 64, borderRadius: 32,
    backgroundColor: 'rgba(255,255,255,0.15)',
    justifyContent: 'center', alignItems: 'center', marginBottom: 10,
  },
  iconText: { fontSize: 32 },
  title: { fontSize: 26, fontWeight: 'bold', color: '#fff', marginBottom: 4 },
  subtitle: { fontSize: 14, color: 'rgba(255,255,255,0.7)' },
  scroll: { padding: 20, paddingTop: 24 },
  card: {
    backgroundColor: '#fff', borderRadius: 16, padding: 24,
    elevation: 4, shadowColor: '#000', shadowOpacity: 0.08,
    shadowRadius: 8, marginBottom: 20,
  },
  label: { fontSize: 14, fontWeight: '600', color: '#374151', marginBottom: 6 },
  input: {
    borderWidth: 1, borderColor: '#E5E7EB', backgroundColor: '#F9FAFB',
    padding: 12, borderRadius: 10, marginBottom: 16, fontSize: 15, color: '#111827',
  },
  subjectChip: {
    paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20,
    backgroundColor: '#F3F4F6', marginRight: 10, borderWidth: 1, borderColor: '#E5E7EB',
  },
  subjectChipSelected: {
    backgroundColor: '#1E1B4B', borderColor: '#1E1B4B',
  },
  subjectChipText: { color: '#4B5563', fontSize: 14, fontWeight: '500' },
  subjectChipTextSelected: { color: '#fff' },
  textArea: { height: 150 },
  infoBox: {
    flexDirection: 'row', alignItems: 'flex-start',
    backgroundColor: '#FFFBEB', borderRadius: 10,
    padding: 12, marginBottom: 20, gap: 8,
  },
  infoIcon: { fontSize: 18 },
  infoText: { flex: 1, fontSize: 13, color: '#92400E', lineHeight: 18 },
  button: {
    backgroundColor: '#1E1B4B', padding: 15,
    borderRadius: 10, alignItems: 'center', elevation: 2,
  },
  buttonDisabled: { backgroundColor: '#9CA3AF' },
  buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  back: { textAlign: 'center', color: '#6B7280', fontSize: 14, marginBottom: 20 },
});