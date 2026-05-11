import React from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  ScrollView,
} from 'react-native';

export default function TeacherPortal({ goAttendance, goModules, goQuiz, back }) {
  return (
    <View style={styles.wrapper}>

      {/* Top Header */}
      <View style={styles.header}>
        <View style={styles.iconCircle}>
          <Text style={styles.iconText}>👨‍🏫</Text>
        </View>
        <Text style={styles.title}>Teacher Portal</Text>
        <Text style={styles.subtitle}>Manage your class from here</Text>
      </View>

      {/* Menu Cards */}
      <ScrollView contentContainerStyle={styles.scroll}>

        <Pressable style={styles.card} onPress={goAttendance}>
          <View style={[styles.cardIcon, { backgroundColor: '#ECFDF5' }]}>
            <Text style={styles.cardEmoji}>📋</Text>
          </View>
          <View style={styles.cardContent}>
            <Text style={styles.cardTitle}>Take Attendance</Text>
            <Text style={styles.cardDesc}>Mark attendance for today's class</Text>
          </View>
          <Text style={styles.arrow}>›</Text>
        </Pressable>

        <Pressable style={styles.card} onPress={goModules}>
          <View style={[styles.cardIcon, { backgroundColor: '#EEF2FF' }]}>
            <Text style={styles.cardEmoji}>📚</Text>
          </View>
          <View style={styles.cardContent}>
            <Text style={styles.cardTitle}>Add Module</Text>
            <Text style={styles.cardDesc}>Upload study materials for students</Text>
          </View>
          <Text style={styles.arrow}>›</Text>
        </Pressable>

        <Pressable style={styles.card} onPress={goQuiz}>
          <View style={[styles.cardIcon, { backgroundColor: '#FFF7ED' }]}>
            <Text style={styles.cardEmoji}>✏️</Text>
          </View>
          <View style={styles.cardContent}>
            <Text style={styles.cardTitle}>Generate Quiz</Text>
            <Text style={styles.cardDesc}>Create a quiz for your students</Text>
          </View>
          <Text style={styles.arrow}>›</Text>
        </Pressable>

      </ScrollView>

      {/* Logout */}
      <Pressable style={styles.logoutBtn} onPress={back}>
        <Text style={styles.logoutText}>🚪 Logout</Text>
      </Pressable>

    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },
  header: {
    backgroundColor: '#1E1B4B',
    paddingTop: 60,
    paddingBottom: 30,
    alignItems: 'center',
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
  },
  iconCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: 'rgba(255,255,255,0.15)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  iconText: {
    fontSize: 32,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.7)',
  },
  scroll: {
    padding: 20,
    paddingTop: 24,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 18,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.07,
    shadowRadius: 6,
  },
  cardIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  cardEmoji: {
    fontSize: 24,
  },
  cardContent: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 3,
  },
  cardDesc: {
    fontSize: 12,
    color: '#6B7280',
  },
  arrow: {
    fontSize: 24,
    color: '#9CA3AF',
    fontWeight: 'bold',
  },
  logoutBtn: {
    margin: 20,
    padding: 14,
    borderRadius: 12,
    backgroundColor: '#FEE2E2',
    alignItems: 'center',
  },
  logoutText: {
    color: '#DC2626',
    fontWeight: '700',
    fontSize: 15,
  },
});