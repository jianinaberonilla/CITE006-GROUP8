import { Image, StyleSheet, Text, View } from 'react-native';

export default function ItemCard({ name, location, status, icon, image, needsAttention }) {  return (
    <View style={[styles.card, needsAttention && styles.attention]}>
      {image ? (
        <Image source={image} style={styles.image} resizeMode="contain" />
      ) : (
        <Text style={styles.icon}>{icon}</Text>
      )}
      <View style={styles.info}>
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.location}>{location}</Text>
      </View>
      <View style={[styles.badge, !needsAttention && styles.badgeLater]}>
        <Text style={styles.badgeText}>{status}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
    card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 18,
    borderWidth: 2,
    borderColor: 'transparent',
    padding: 14,
    marginBottom: 12,
  },
  attention: { borderColor: '#e07a1f' },


  image: { width: 44, height: 44 },
  icon: { fontSize: 32, width: 44, textAlign: 'center' },
  info: { flex: 1, marginLeft: 12 },
  name: { fontSize: 16, fontWeight: 'bold', color: '#1f2a1c' },
  location: { fontSize: 13, color: '#666' },
  badge: {
    backgroundColor: '#557535',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  badgeLater: { backgroundColor: '#8c9484' },
  badgeText: { color: '#fff', fontSize: 12, fontWeight: '600' },
});
