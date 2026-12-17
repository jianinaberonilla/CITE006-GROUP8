import { Ionicons } from '@expo/vector-icons';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ItemCard from '../components/ItemCard';

const plants = [
  { id: '1', name: 'Monstera', location: 'Windowsill', status: 'Today', icon: '🪴', light: 'Bright light', every: 7 },
  { id: '2', name: 'Pothos', location: 'Desk', status: 'Today', icon: '🌿', light: 'Medium light', every: 7 },
  { id: '3', name: 'Snake Plant', location: 'Bedroom', status: 'In 3 days', icon: '🌱', light: 'Low light', every: 14 },
  { id: '4', name: 'Aloe Vera', location: 'Balcony', status: 'In 5 days', icon: '🌵', light: 'Bright light', every: 14 },
];

const tabs = [
  { icon: 'water-outline', label: 'Today' },
  { icon: 'home-outline', label: 'Home' },
  { icon: 'add', label: 'Add' },
];

export default function HomeScreen({ navigation }) {
  const due = plants.filter((p) => p.status === 'Today');
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.profile}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>S</Text>
          </View>
          <View>
            <Text style={styles.greeting}>{greeting}</Text>
            <Text style={styles.user}>Sofia</Text>
          </View>
        </View>

        <View style={styles.search}>
          <Ionicons name="search" size={18} color="#444" />
          <TextInput placeholder="Search" style={styles.input} />
        </View>

        <View style={styles.banner}>
          <Text style={styles.bannerTitle}>{due.length} plants need water today</Text>
          <Text style={styles.bannerText}>{due.map((p) => p.name).join(' and ')}</Text>
          <View style={styles.bannerButton}>
            <Text style={styles.bannerButtonText}>View today</Text>
          </View>
        </View>

        <View style={styles.sectionRow}>
          <Text style={styles.section}>My plants</Text>
          <Text style={styles.seeAll}>See all</Text>
        </View>

        {plants.map((item) => (
          <Pressable key={item.id} onPress={() => navigation.navigate('Detail', { item })}>
            <ItemCard
              name={item.name}
              location={item.location}
              status={item.status}
              icon={item.icon}
              image={item.image}
              needsAttention={item.status === 'Today'}
            />
          </Pressable>
        ))}
      </ScrollView>

      <View style={styles.nav}>
        {tabs.map((tab) => {
          const color = tab.label === 'Home' ? '#557535' : '#555';
          return (
            <View key={tab.label} style={styles.navItem}>
              <Ionicons name={tab.icon} size={22} color={color} />
              <Text style={[styles.navText, { color }]}>{tab.label}</Text>
            </View>
          );
        })}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f1f1f1' },
  content: { padding: 20 },
  profile: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  avatar: {
    width: 48, height: 48, borderRadius: 24, backgroundColor: '#cfe0bd',
    alignItems: 'center', justifyContent: 'center',
  },
  avatarText: { fontSize: 20, fontWeight: 'bold', color: '#385020' },
  greeting: { fontSize: 14, color: '#444' },
  user: { fontSize: 18, fontWeight: 'bold', color: '#1f2a1c' },
  search: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#ddd',
    borderRadius: 24, paddingHorizontal: 14, marginTop: 20,
  },
  input: { flex: 1, paddingVertical: 10, marginLeft: 8 },
  banner: { backgroundColor: '#5f7f3f', borderRadius: 20, padding: 20, marginTop: 16 },
  bannerTitle: { color: '#fff', fontSize: 19, fontWeight: 'bold' },
  bannerText: { color: '#e2ead8', fontSize: 15, marginTop: 4 },
  bannerButton: {
    alignSelf: 'flex-start', backgroundColor: '#fff', borderRadius: 24,
    paddingHorizontal: 28, paddingVertical: 10, marginTop: 24,
  },
  bannerButtonText: { fontWeight: '600', color: '#1f2a1c' },
  sectionRow: {
    flexDirection: 'row', justifyContent: 'space-between',
    marginTop: 20, marginBottom: 12,
  },
  section: { fontSize: 16, fontWeight: 'bold' },
  seeAll: { color: '#555' },
  nav: {
    flexDirection: 'row', justifyContent: 'space-around', backgroundColor: '#fff',
    borderRadius: 32, borderWidth: 1, borderColor: '#ddd',
    marginHorizontal: 20, marginBottom: 8, paddingVertical: 10,
  },
  navItem: { alignItems: 'center' },
  navText: { fontSize: 11, marginTop: 2 },
});
