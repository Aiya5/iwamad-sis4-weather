import { View, Text, Pressable, StyleSheet } from "react-native";

export default function RecentList({ recent, onSelect, onRemove, theme }: any) {
  if (recent.length === 0) return null;
  return (
    <View style={styles.container}>
      <Text style={[styles.heading, { color: theme.text }]}>Recent searches</Text>
      <Text style={{ color: theme.text, fontSize: 12, marginBottom: 8 }}>Tap to search again · Long-press to remove</Text>
      {recent.map((city: string) => (
        <Pressable key={city} onPress={() => onSelect(city)} onLongPress={() => onRemove(city)} style={({ pressed }) => [styles.item, { borderColor: theme.text, opacity: pressed ? 0.5 : 1 }]}>
          <Text style={{ color: theme.text, fontSize: 16 }}>{city}</Text>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginTop: 20 },
  heading: { fontSize: 18, fontWeight: "bold", marginBottom: 4 },
  item: { padding: 12, borderWidth: 1, borderRadius: 8, marginBottom: 8, minHeight: 44, justifyContent: "center" },
});
