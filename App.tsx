import * as React from 'react';
import { StyleSheet, View, Text, Pressable, Animated, Dimensions } from 'react-native';
import TeacherScreen from './src/TeacherScreen';
import StudentScreen from './src/StudentScreen';
import SplashScreen from './src/SplashScreen';
import StudentLogin from './src/StudentLogin';
import TeacherLogin from './src/TeacherLogin';
import StudentPortal from './src/StudentPortal';
import TeacherPortal from './src/TeacherPortal';
import tw from 'twrnc';

const { width, height } = Dimensions.get("window");

const symbols = ["=", "÷", "×", "+", "-", "%", "√", "∑", "∫", "π", "e", "φ", "∞", "∂", "∇", "∈", "∉", "∪"];

export default function App() {

  const [selected, setSelected] = React.useState<
    | null
    | 'student'
    | 'teacher'
    | 'studentLogin'
    | 'teacherLogin'
    | 'studentPortal'
    | 'teacherPortal'
  >(null);

  const [showSplash, setShowSplash] = React.useState(true);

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
        goPortal={() => setSelected('studentPortal')}
        back={() => setSelected(null)}
      />
    );
  }

  // PORTALS

  if (selected === 'teacherPortal') {
    return (
      <TeacherPortal
        goAttendance={() => setSelected('teacher')}
        goModules={() => {}}
        goQuiz={() => {}}
        back={() => setSelected(null)}
      />
    );
  }

  if (selected === 'studentPortal') {
    return (
      <StudentPortal
        goAttendance={() => setSelected('student')}
        goModules={() => {}}
        goQuiz={() => {}}
        back={() => setSelected(null)}
      />
    );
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