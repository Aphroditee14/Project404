import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  ActivityIndicator,
  Pressable,
  Alert,
  ScrollView
} from 'react-native';
import { getFirestore, collection, query, orderBy, onSnapshot, addDoc, serverTimestamp } from '@react-native-firebase/firestore';

export default function StudentQuiz({ studentName, back }) {
  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Quiz attempt state
  const [selectedQuiz, setSelectedQuiz] = useState(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    let unsubscribe = () => {};
    try {
      const db = getFirestore();
      const q = query(collection(db, 'quizzes'), orderBy('createdAt', 'desc'));
      
      unsubscribe = onSnapshot(q, snapshot => {
        if (!snapshot) return;
        const data = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data(),
        }));
        setQuizzes(data);
        setLoading(false);
      }, error => {
        console.log('Error fetching quizzes:', error);
        setLoading(false);
      });
    } catch (e) {
      console.log('Firebase init error:', e);
      Alert.alert("Firebase Error", "Firebase native module is missing. Please stop the terminal, clear some disk space, and run 'npm run android' again.");
      setLoading(false);
    }

    return () => unsubscribe();
  }, []);

  const selectOption = (optionIndex) => {
    setAnswers(prev => ({ ...prev, [currentQuestionIndex]: optionIndex }));
  };

  const nextQuestion = () => {
    if (currentQuestionIndex < selectedQuiz.questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    }
  };

  const prevQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
    }
  };

  const submitQuiz = async () => {
    // Check if all answered
    if (Object.keys(answers).length < selectedQuiz.questions.length) {
      Alert.alert('Incomplete', 'Please answer all questions before submitting.');
      return;
    }

    setSubmitting(true);
    let score = 0;

    selectedQuiz.questions.forEach((q, index) => {
      if (answers[index] === q.correctOptionIndex) {
        score += 1;
      }
    });

    try {
      const db = getFirestore();
      await addDoc(collection(db, 'quiz_results'), {
        studentName: studentName || 'Unknown Student',
        quizId: selectedQuiz.id,
        quizTopic: selectedQuiz.topic,
        score: score,
        totalQuestions: selectedQuiz.questions.length,
        submittedAt: serverTimestamp(),
      });

      Alert.alert('Quiz Completed! 🎉', `You scored ${score} out of ${selectedQuiz.questions.length}`, [
        { text: 'OK', onPress: () => setSelectedQuiz(null) }
      ]);
    } catch (error) {
      console.log('Error submitting quiz result:', error);
      Alert.alert('Error', 'Could not save your score. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  // Render loading state
  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#059669" />
        <Text style={{ marginTop: 10 }}>Loading available quizzes...</Text>
      </View>
    );
  }

  // Render Active Quiz Mode
  if (selectedQuiz) {
    const currentQ = selectedQuiz.questions[currentQuestionIndex];
    return (
      <View style={styles.container}>
        <View style={styles.quizHeader}>
          <Text style={styles.quizHeaderTitle}>{selectedQuiz.topic}</Text>
          <Text style={styles.progressText}>Question {currentQuestionIndex + 1} of {selectedQuiz.questions.length}</Text>
        </View>

        <ScrollView contentContainerStyle={styles.quizScroll}>
          <Text style={styles.questionText}>{currentQ.question}</Text>
          
          <View style={styles.optionsContainer}>
            {currentQ.options.map((opt, idx) => {
              const isSelected = answers[currentQuestionIndex] === idx;
              return (
                <Pressable
                  key={idx}
                  style={[styles.optionCard, isSelected && styles.optionCardSelected]}
                  onPress={() => selectOption(idx)}
                >
                  <View style={[styles.radio, isSelected && styles.radioSelected]} />
                  <Text style={[styles.optionText, isSelected && styles.optionTextSelected]}>{opt}</Text>
                </Pressable>
              );
            })}
          </View>

          <View style={styles.navButtons}>
            <Pressable 
              style={[styles.navBtn, currentQuestionIndex === 0 && styles.navBtnDisabled]} 
              onPress={prevQuestion}
              disabled={currentQuestionIndex === 0}
            >
              <Text style={styles.navBtnText}>Previous</Text>
            </Pressable>

            {currentQuestionIndex === selectedQuiz.questions.length - 1 ? (
              <Pressable 
                style={[styles.navBtn, styles.submitBtn, submitting && styles.navBtnDisabled]} 
                onPress={submitQuiz}
                disabled={submitting}
              >
                <Text style={styles.navBtnText}>{submitting ? 'Submitting...' : 'Submit Quiz'}</Text>
              </Pressable>
            ) : (
              <Pressable style={styles.navBtn} onPress={nextQuestion}>
                <Text style={styles.navBtnText}>Next</Text>
              </Pressable>
            )}
          </View>
        </ScrollView>

        <Pressable 
          style={styles.cancelBtn} 
          onPress={() => {
            Alert.alert('Cancel Quiz', 'Are you sure? Your progress will be lost.', [
              { text: 'No' },
              { text: 'Yes', onPress: () => setSelectedQuiz(null) }
            ]);
          }}
        >
          <Text style={styles.cancelBtnText}>Cancel Quiz</Text>
        </Pressable>
      </View>
    );
  }

  // Render List of Quizzes Mode
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Available Quizzes</Text>

      {quizzes.length === 0 ? (
        <View style={styles.centered}>
          <Text style={styles.empty}>No quizzes available at the moment.</Text>
        </View>
      ) : (
        <FlatList
          data={quizzes}
          keyExtractor={item => item.id}
          contentContainerStyle={{ paddingBottom: 20 }}
          renderItem={({ item }) => (
            <Pressable 
              style={styles.card}
              onPress={() => {
                setSelectedQuiz(item);
                setCurrentQuestionIndex(0);
                setAnswers({});
              }}
            >
              <View style={styles.cardIcon}>
                <Text style={{ fontSize: 24 }}>🧠</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.cardTitle}>{item.topic}</Text>
                <Text style={styles.cardSub}>{item.questionCount || item.questions?.length || 0} Questions</Text>
              </View>
              <Text style={styles.arrow}>Start ›</Text>
            </Pressable>
          )}
        />
      )}

      <Pressable onPress={back} style={styles.backBtn}>
        <Text style={styles.backBtnText}>← Back to Portal</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F3F4F6', padding: 20, paddingTop: 40 },
  centered: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 26, fontWeight: 'bold', color: '#111827', marginBottom: 20 },
  empty: { fontSize: 16, color: '#6B7280' },
  
  card: {
    backgroundColor: '#fff', padding: 16, borderRadius: 12, marginBottom: 16,
    flexDirection: 'row', alignItems: 'center', elevation: 2,
    shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 5,
  },
  cardIcon: {
    width: 48, height: 48, borderRadius: 24, backgroundColor: '#ECFDF5',
    justifyContent: 'center', alignItems: 'center', marginRight: 16,
  },
  cardTitle: { fontSize: 18, fontWeight: 'bold', color: '#1F2937' },
  cardSub: { fontSize: 14, color: '#6B7280', marginTop: 4 },
  arrow: { fontSize: 16, fontWeight: 'bold', color: '#059669' },
  
  backBtn: { alignSelf: 'center', marginTop: 10, padding: 10 },
  backBtnText: { color: '#6B7280', fontSize: 15 },

  // Active Quiz Styles
  quizHeader: {
    backgroundColor: '#059669', padding: 20, borderRadius: 16, marginBottom: 20,
    alignItems: 'center', elevation: 3,
  },
  quizHeaderTitle: { color: '#fff', fontSize: 22, fontWeight: 'bold', marginBottom: 5 },
  progressText: { color: 'rgba(255,255,255,0.8)', fontSize: 14 },
  
  quizScroll: { paddingBottom: 20 },
  questionText: { fontSize: 20, fontWeight: '600', color: '#1F2937', marginBottom: 24, lineHeight: 28 },
  
  optionsContainer: { gap: 12, marginBottom: 30 },
  optionCard: {
    backgroundColor: '#fff', borderWidth: 2, borderColor: '#E5E7EB',
    borderRadius: 12, padding: 16, flexDirection: 'row', alignItems: 'center',
  },
  optionCardSelected: { borderColor: '#059669', backgroundColor: '#ECFDF5' },
  radio: {
    width: 20, height: 20, borderRadius: 10, borderWidth: 2, borderColor: '#D1D5DB', marginRight: 15,
  },
  radioSelected: { borderColor: '#059669', backgroundColor: '#059669' },
  optionText: { fontSize: 16, color: '#4B5563', flex: 1 },
  optionTextSelected: { color: '#065F46', fontWeight: '600' },
  
  navButtons: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 10 },
  navBtn: { backgroundColor: '#4B5563', paddingVertical: 14, paddingHorizontal: 24, borderRadius: 10, flex: 0.48, alignItems: 'center' },
  submitBtn: { backgroundColor: '#059669' },
  navBtnDisabled: { opacity: 0.5 },
  navBtnText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  
  cancelBtn: { marginTop: 20, alignSelf: 'center', padding: 10 },
  cancelBtnText: { color: '#DC2626', fontWeight: '600', fontSize: 15 },
});
