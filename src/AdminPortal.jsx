import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';

export default function AdminPortal({ goStudents, goSubjects, back }) {
  return (
    <View style={styles.container}>
      {/* Header Profile Section */}
      <View style={styles.header}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>👑</Text>
        </View>
        <Text style={styles.welcome}>Welcome, Admin</Text>
        <Text style={styles.roleText}>Platform Administrator</Text>
      </View>

      <View style={styles.grid}>
        <Pressable style={styles.card} onPress={goStudents}>
          <View style={[styles.cardIcon, { backgroundColor: '#DBEAFE' }]}>
            <Text style={{ fontSize: 24 }}>👥</Text>
          </View>
          <Text style={styles.cardTitle}>Manage Students</Text>
          <Text style={styles.cardSub}>Add or remove students</Text>
        </Pressable>

        <Pressable style={styles.card} onPress={goSubjects}>
          <View style={[styles.cardIcon, { backgroundColor: '#FEF3C7' }]}>
            <Text style={{ fontSize: 24 }}>📚</Text>
          </View>
          <Text style={styles.cardTitle}>Manage Subjects</Text>
          <Text style={styles.cardSub}>Update subjects in real-time</Text>
        </Pressable>
      </View>

      <Pressable onPress={back} style={styles.logoutBtn}>
        <Text style={styles.logoutText}>Logout</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F3F4F6', padding: 20, paddingTop: 60 },
  header: { alignItems: 'center', marginBottom: 40 },
  avatar: {
    width: 80, height: 80, borderRadius: 40, backgroundColor: '#DC2626',
    justifyContent: 'center', alignItems: 'center', marginBottom: 12, elevation: 4,
  },
  avatarText: { fontSize: 36, color: '#fff' },
  welcome: { fontSize: 24, fontWeight: 'bold', color: '#1F2937' },
  roleText: { fontSize: 14, color: '#6B7280', marginTop: 4 },
  grid: { gap: 16 },
  card: {
    backgroundColor: '#fff', borderRadius: 16, padding: 20,
    flexDirection: 'row', alignItems: 'center', elevation: 2,
    shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 5,
  },
  cardIcon: {
    width: 50, height: 50, borderRadius: 25,
    justifyContent: 'center', alignItems: 'center', marginRight: 16,
  },
  cardTitle: { fontSize: 18, fontWeight: 'bold', color: '#1F2937' },
  cardSub: { fontSize: 13, color: '#6B7280', marginTop: 4 },
  logoutBtn: {
    marginTop: 'auto', marginBottom: 20, alignSelf: 'center',
    paddingVertical: 10, paddingHorizontal: 30, borderRadius: 8, backgroundColor: '#FEE2E2',
  },
  logoutText: { color: '#DC2626', fontWeight: '600', fontSize: 16 },
});
