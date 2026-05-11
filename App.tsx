import * as React from 'react';
import { StyleSheet, View, Text, Pressable, Animated, Dimensions } from 'react-native';
import TeacherScreen from './src/TeacherScreen';
import StudentScreen from './src/StudentScreen';
import SplashScreen from './src/SplashScreen';
import StudentLogin from './src/StudentLogin';
import TeacherLogin from './src/TeacherLogin';
import StudentPortal from './src/StudentPortal';
import TeacherPortal from './src/TeacherPortal';
import TeacherModules from './src/TeacherModules';
import StudentModules from './src/StudentModules';
import TeacherQuiz from './src/TeacherQuiz';
import StudentQuiz from './src/StudentQuiz';
import AdminLogin from './src/AdminLogin';
import AdminPortal from './src/AdminPortal';
import AdminStudents from './src/AdminStudents';
import AdminSubjects from './src/AdminSubjects';
import tw from 'twrnc';

const { width, height } = Dimensions.get("window");

const symbols = ["=", "÷", "×", "+", "-", "%", "√", "∑", "∫", "π", "e", "φ", "∞", "∂", "∇", "∈", "∉", "∪"];

export default function App() {

  const [selected, setSelected] = React.useState(null);
  const [showSplash, setShowSplash] = React.useState(true);
  const [studentName, setStudentName] = React.useState(''); // 👈 new

  const animatedValues = React.useRef(
    Array.from({ length: 18 }, () => new Animated.Value(0))
  ).current;

  React.useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  React.useEffect(() => {
    animatedValues.forEach((value, i) => {
      Animated.loop(
        Animated.sequence([
          Animated.timing(value, {
            toValue: 1,
            duration: 3000 + i * 300,
            useNativeDriver: true,
          }),
          Animated.timing(value, {
            toValue: 0,
            duration: 3000 + i * 300,
            useNativeDriver: true,
          }),
        ])
      ).start();
    });
  }, []);

  if (showSplash) {
    return <SplashScreen />;
  }

  // LOGIN SCREENS
  if (selected === 'teacherLogin') {
    return (
      <TeacherLogin
        goPortal={() => setSelected('teacherPortal')}
        back={() => setSelected(null)}
      />
    );
  }

  if (selected === 'studentLogin') {
    return (
      <StudentLogin
        goPortal={(name) => {        // 👈 receive name
          setStudentName(name);      // 👈 save it
          setSelected('studentPortal');
        }}
        back={() => setSelected(null)}
      />
    );
  }

  if (selected === 'adminLogin') {
    return (
      <AdminLogin
        goPortal={() => setSelected('adminPortal')}
        back={() => setSelected(null)}
      />
    );
  }

  // PORTALS
  if (selected === 'teacherPortal') {
    return (
      <TeacherPortal
        goAttendance={() => setSelected('teacher')}
        goModules={() => setSelected('teacherModules')}
        goQuiz={() => setSelected('teacherQuiz')}
        back={() => setSelected(null)}
      />
    );
  }

  if (selected === 'studentPortal') {
    return (
      <StudentPortal
        studentName={studentName}   // 👈 pass it down
        goAttendance={() => setSelected('student')}
        goModules={() => setSelected('studentModules')}
        goQuiz={() => setSelected('studentQuiz')}
        back={() => setSelected(null)}
      />
    );
  }

  if (selected === 'adminPortal') {
    return (
      <AdminPortal
        goStudents={() => setSelected('adminStudents')}
        goSubjects={() => setSelected('adminSubjects')}
        back={() => setSelected(null)}
      />
    );
  }

  // ADMIN SCREENS
  if (selected === 'adminStudents') {
    return <AdminStudents back={() => setSelected('adminPortal')} />;
  }

  if (selected === 'adminSubjects') {
    return <AdminSubjects back={() => setSelected('adminPortal')} />;
  }

  // MODULE SCREENS
  if (selected === 'teacherModules') {
    return <TeacherModules back={() => setSelected('teacherPortal')} />;
  }

  if (selected === 'studentModules') {
    return <StudentModules back={() => setSelected('studentPortal')} />;
  }

  // QUIZ SCREENS
  if (selected === 'teacherQuiz') {
    return <TeacherQuiz back={() => setSelected('teacherPortal')} />;
  }

  if (selected === 'studentQuiz') {
    return <StudentQuiz studentName={studentName} back={() => setSelected('studentPortal')} />;
  }

  // ATTENDANCE SCREENS
  if (selected === 'teacher') {
    return <TeacherScreen back={() => setSelected('teacherPortal')} />;
  }

  if (selected === 'student') {
    return <StudentScreen back={() => setSelected('studentPortal')} />;
  }

  // ROLE SELECTION SCREEN
  return (
    <View style={styles.container}>
      {animatedValues.map((value, i) => {
        const randomX = Math.random() * width;
        const randomY = Math.random() * height;
        return (
          <Animated.Text
            key={i}
            style={[
              styles.symbol,
              {
                left: randomX,
                top: randomY,
                transform: [{
                  translateY: value.interpolate({
                    inputRange: [0, 1],
                    outputRange: [0, -25],
                  }),
                }],
              },
            ]}
          >
            {symbols[i % symbols.length]}
          </Animated.Text>
        );
      })}

      <View style={styles.header}>
        <Text style={tw`text-4xl font-bold text-gray-600 mt-20 mb-6`}>
          LearnTrack
        </Text>
      </View>

      <View style={styles.buttonsContainer}>
        <Pressable
          style={styles.button}
          android_ripple={{ color: '#fff' }}
          onPress={() => setSelected('studentLogin')}
        >
          <Text style={styles.buttonText}>I am a Student</Text>
        </Pressable>

        <Pressable
          style={styles.button}
          android_ripple={{ color: '#fff' }}
          onPress={() => setSelected('teacherLogin')}
        >
          <Text style={styles.buttonText}>I am a Teacher</Text>
        </Pressable>

        <Pressable
          style={[styles.button, { backgroundColor: '#DC2626' }]}
          android_ripple={{ color: '#fff' }}
          onPress={() => setSelected('adminLogin')}
        >
          <Text style={styles.buttonText}>I am an Admin</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
    alignItems: "center",
    justifyContent: "center",
  },
  header: {
    position: "absolute",
    top: 70,
  },
  buttonsContainer: {
    width: "100%",
    alignItems: "center",
  },
  button: {
    width: "60%",
    padding: 15,
    backgroundColor: "#4F46E5",
    borderRadius: 12,
    marginBottom: 15,
    alignItems: "center",
    elevation: 4,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  symbol: {
    position: "absolute",
    fontSize: 32,
    color: "#D1D5DB",
    fontWeight: "bold",
  },
});