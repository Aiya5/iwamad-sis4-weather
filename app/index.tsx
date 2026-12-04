import { useState } from "react";
import { View, TextInput, Pressable, Text, StyleSheet } from "react-native";
import { router } from "expo-router";
import { useTheme } from "../src/theme";
import { useRecentSearches } from "../src/storage/RecentSearchesContext";
import RecentList from "../src/components/RecentList";

export default function HomeScreen() {
  const theme = useTheme();
  const [query, setQuery] = useState("");
  const [error, setError] = useState("");
  const { recent, add, remove } = useRecentSearches();

  const handleSearch = (city: string) => {
    if (!city.trim()) { setError("Please enter a city name."); return; }
    setError("");
    router.push(`/weather/${encodeURIComponent(city.trim())}`);
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <TextInput style={[styles.input, { color: theme.text, borderColor: theme.text }]} placeholder="Enter city name" placeholderTextColor={theme.text + "80"} value={query} onChangeText={setQuery} onSubmitEditing={() => handleSearch(query)} />
      {error ? <Text style={{ color: "red" }}>{error}</Text> : null}
      <Pressable onPress={() => handleSearch(query)} style={[styles.btn, { backgroundColor: theme.primary }]}>
        <Text style={styles.btnText}>Search</Text>
      </Pressable>
      <RecentList recent={recent} onSelect={handleSearch} onRemove={remove} theme={theme} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, paddingTop: 50 },
  input: { borderWidth: 1, padding: 12, borderRadius: 8, marginBottom: 10, fontSize: 16 },
  btn: { padding: 14, borderRadius: 8, alignItems: "center", marginBottom: 20 },
  btnText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
});
