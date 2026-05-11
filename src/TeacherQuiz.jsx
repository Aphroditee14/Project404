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
  ActivityIndicator,
  TouchableOpacity
} from 'react-native';
import { getFirestore, collection, addDoc, serverTimestamp, onSnapshot, query, orderBy } from '@react-native-firebase/firestore';

// ⚠️ REPLACE THIS WITH YOUR ACTUAL GEMINI API KEY
const GEMINI_API_KEY = 'YOUR_API_KEY_HERE';

export default function TeacherQuiz({ back }) {
  const [topic, setTopic] = useState('');
  const [numQuestions, setNumQuestions] = useState('3');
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
        }
      );
    } catch (e) {
      console.log('Firebase init error:', e);
      Alert.alert('Firebase Error', 'Could not connect to Firebase.');
    }
    return () => unsubscribe();
  }, []);

  const generateAndPublish = async () => {
    console.log("Generate button pressed!");
    if (!selectedSubject) {
      Alert.alert('Missing Subject', 'Please select a subject for this quiz.');
      return;
    }
    if (!topic.trim()) {
      Alert.alert('Missing Info', 'Please enter a quiz topic.');
      return;
    }
    const count = parseInt(numQuestions, 10);
    if (isNaN(count) || count < 1 || count > 10) {
      Alert.alert('Invalid Number', 'Please enter a valid number between 1 and 10.');
      return;
    }

    setLoading(true);

    try {
      let questions = [];

      // If API key is not provided, use mock data to avoid crashing
      if (GEMINI_API_KEY === 'YOUR_API_KEY_HERE') {
        console.warn('API Key not found, using mock data.');
        await new Promise(resolve => setTimeout(resolve, 1500)); // Simulate API delay
        questions = Array.from({ length: count }).map((_, i) => ({
          question: `Mock Question ${i + 1} about ${topic}?`,
          options: ['Option A', 'Option B', 'Option C', 'Option D'],
          correctOptionIndex: Math.floor(Math.random() * 4)
        }));
      } else {
        // Call Gemini API
        const prompt = `Generate exactly ${count} multiple choice questions about "${topic}". 
Return ONLY a valid JSON array of objects. Do not include markdown formatting or backticks.
Each object must have exactly these keys: 
"question" (string), 
"options" (array of exactly 4 strings), 
"correctOptionIndex" (number between 0 and 3 representing the index of the correct option).`;

        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${GEMINI_API_KEY}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: { temperature: 0.7 }
          })
        });

        const data = await response.json();

        if (data.error) {
          throw new Error(data.error.message);
        }

        const textResponse = data.candidates[0].content.parts[0].text;

        // Clean markdown backticks if Gemini includes them
        const cleanedText = textResponse.replace(/```json/g, '').replace(/```/g, '').trim();
        questions = JSON.parse(cleanedText);
      }

      // ✅ Save to Firestore
      const db = getFirestore();
      await addDoc(collection(db, 'quizzes'), {
        topic: topic.trim(),
        subjectId: selectedSubject.id,
        subjectName: selectedSubject.name,
        questionCount: count,
        questions,
        createdAt: serverTimestamp(),
      });

      Alert.alert('✅ Success', `Quiz on "${topic}" with ${count} questions published!`);
      setTopic('');
      setNumQuestions('3');
    } catch (error) {
      console.log('Error generating/publishing quiz:', error);
      Alert.alert('Error', error.message || 'Failed to generate quiz');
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
          <Text style={styles.iconText}>🤖</Text>
        </View>
        <Text style={styles.title}>AI Quiz Generator</Text>
        <Text style={styles.subtitle}>Enter a topic to generate an AI quiz</Text>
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

          <Text style={styles.label}>Quiz Topic</Text>
          <TextInput
            placeholder="e.g. History of Rome"
            style={styles.input}
            value={topic}
            onChangeText={setTopic}
            placeholderTextColor="#aaa"
          />

          <Text style={styles.label}>Number of Questions (1-10)</Text>
          <TextInput
            placeholder="e.g. 5"
            style={styles.input}
            value={numQuestions}
            onChangeText={setNumQuestions}
            keyboardType="number-pad"
            placeholderTextColor="#aaa"
          />

          <View style={styles.infoBox}>
            <Text style={styles.infoIcon}>💡</Text>
            <Text style={styles.infoText}>
              Our AI will automatically generate multiple choice questions based on the topic. It will be instantly published for students.
            </Text>
          </View>

          <TouchableOpacity
            style={[styles.button, loading && styles.buttonDisabled]}
            onPress={generateAndPublish}
            disabled={loading}
            activeOpacity={0.7}
          >
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.buttonText}>✨ Generate & Publish</Text>
            )}
          </TouchableOpacity>
        </View>

        <TouchableOpacity onPress={back}>
          <Text style={styles.back}>← Back to Portal</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  wrapper: { flex: 1, backgroundColor: '#F3F4F6' },
  header: {
    backgroundColor: '#065F46', // Distinct green color for Quiz section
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
    elevation: 4, shadowColor: '#000', shadowOpacity: 0.08, shadowRadius: 8, marginBottom: 20,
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
    backgroundColor: '#065F46', borderColor: '#065F46',
  },
  subjectChipText: { color: '#4B5563', fontSize: 14, fontWeight: '500' },
  subjectChipTextSelected: { color: '#fff' },
  infoBox: {
    flexDirection: 'row', alignItems: 'flex-start',
    backgroundColor: '#ECFDF5', borderRadius: 10, padding: 12, marginBottom: 20, gap: 8,
  },
  infoIcon: { fontSize: 18 },
  infoText: { flex: 1, fontSize: 13, color: '#065F46', lineHeight: 18 },
  button: {
    backgroundColor: '#065F46', padding: 15, borderRadius: 10, alignItems: 'center', elevation: 2,
  },
  buttonDisabled: { backgroundColor: '#9CA3AF' },
  buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  back: { textAlign: 'center', color: '#6B7280', fontSize: 14, marginBottom: 20 },
});
