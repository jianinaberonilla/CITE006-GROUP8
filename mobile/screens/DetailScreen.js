import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function DetailScreen({ navigation, route }) {
  const { item } = route.params;
  const [watered, setWatered] = useState(false);

  let waterLabel = item.status === 'Today' ? 'Water today' : item.status;
  let lastWatered = item.status === 'Today' ? `${item.every} days ago` : 'Recently';
  if (watered) {
    waterLabel = 'Watered';
    lastWatered = 'Just now';
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Pressable style={styles.back} onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={22} color="#222" />
        </Pressable>

        <View style={styles.hero}>
          {item.image ? (
            <Image source={item.image} style={styles.image} resizeMode="contain" />
          ) : (
            <Text style={styles.icon}>{item.icon}</Text>
          )}
        </View>

        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.location}>{item.location}</Text>

        <View style={styles.chips}>
          <Text style={styles.chip}>{item.light}</Text>
          <Text style={styles.chip}>Every {item.every} days</Text>
          <Text style={[styles.chip, styles.chipDark]}>{waterLabel}</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.label}>Last watered</Text>
          <Text style={styles.value}>{lastWatered}</Text>
          <Text style={[styles.label, styles.tipLabel]}>Hot-day tip</Text>
          <Text style={styles.tip}>Above 30°, add about 50 ml extra.</Text>
        </View>
      </ScrollView>

      <Pressable style={[styles.button, watered && styles.buttonDone]} onPress={() => setWatered(true)}>
        <Text style={styles.buttonText}>{watered ? 'Watered ✓' : 'Mark as watered'}</Text>
      </Pressable>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f1f1f1' },
  content: { padding: 20 },
  back: {
    width: 40, height: 40, borderRadius: 20, backgroundColor: '#fff',
    alignItems: 'center', justifyContent: 'center',
  },
  hero: {
    height: 180, borderRadius: 24, backgroundColor: '#e3ecd8',
    alignItems: 'center', justifyContent: 'center', marginTop: 16,
  },
  image: { width: 140, height: 140 },
  icon: { fontSize: 90 },
  name: { fontSize: 24, fontWeight: 'bold', color: '#1f2a1c', marginTop: 16 },
  location: { color: '#666' },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 14 },
  chip: {
    backgroundColor: '#e3ecd8', color: '#385020', fontSize: 12, fontWeight: '600',
    paddingHorizontal: 10, paddingVertical: 6, borderRadius: 16, overflow: 'hidden',
  },
  chipDark: { backgroundColor: '#557535', color: '#fff' },
  card: { backgroundColor: '#fff', borderRadius: 16, padding: 16, marginTop: 16 },
  label: { fontSize: 12, color: '#666' },
  value: { fontSize: 16, fontWeight: 'bold' },
  tipLabel: { marginTop: 12 },
  tip: { fontSize: 13, color: '#222' },
  button: {
    backgroundColor: '#557535', borderRadius: 30, paddingVertical: 16,
    alignItems: 'center', marginHorizontal: 20, marginBottom: 12,
  },
  buttonDone: { backgroundColor: '#8c9484' },
  buttonText: { color: '#fff', fontWeight: 'bold' },
});
