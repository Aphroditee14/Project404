import React from "react";
import { View, Text, StyleSheet, Animated, Dimensions } from "react-native";

const { width, height } = Dimensions.get("window");
const symbols = ["=", "÷", "×"];

export default function SplashScreen() {

  const animatedValues = React.useRef(
    Array.from({ length: 20 }, () => new Animated.Value(0))
  ).current;

  React.useEffect(() => {

    animatedValues.forEach((value, i) => {

      Animated.loop(
        Animated.sequence([
          Animated.timing(value, {
            toValue: 1,
            duration: 3000 + i * 200,
            useNativeDriver: true,
          }),
          Animated.timing(value, {
            toValue: 0,
            duration: 3000 + i * 200,
            useNativeDriver: true,
          }),
        ])
      ).start();

    });

  }, []);

  return (
    <View style={styles.container}>

      {/* Floating math symbols */}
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

      <Text style={styles.logo}>LearnTrack</Text>
      <Text style={styles.subtitle}>Smart Attendance System</Text>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#ffffff",
    justifyContent: "center",
    alignItems: "center",
  },

  logo: {
    fontSize: 42,
    fontWeight: "bold",
    color: "#000",
  },

  subtitle: {
    marginTop: 10,
    fontSize: 16,
    color: "#555",
  },

  symbol: {
    position: "absolute",
    fontSize: 32,
    color: "#E5E7EB",
    fontWeight: "bold",
  },

});