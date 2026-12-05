import { useEffect } from "react";
import { View, Text, ActivityIndicator, Pressable, RefreshControl, ScrollView, StyleSheet } from "react-native";
import { useLocalSearchParams, router } from "expo-router";
import { useCityWeather } from "../../src/api/useWeather";
import { describeWeather } from "../../src/lib/describeWeather";
import { useRecentSearches } from "../../src/storage/RecentSearchesContext";
import { useTheme } from "../../src/theme";

export default function WeatherScreen() {
  const { city } = useLocalSearchParams<{ city: string }>();
  const theme = useTheme();
  const { data, isPending, isError, error, refetch, isRefetching } = useCityWeather(city);
  const { add } = useRecentSearches();

  useEffect(() => { if (data) add(data.city.name); }, [data]);

  if (isPending) return <View style={[styles.center, { backgroundColor: theme.background }]}><ActivityIndicator size="large" />
  <Text style={{ color: theme.text }}>Loading weather</Text>
  </View>;

  if (isError) {
    if (error.message === "City not found") {
      return (
        <View style={[styles.center, { backgroundColor: theme.background }]}>
          <Text style={{ color: theme.text, fontSize: theme.subtitle }}>City not found</Text>
          <Pressable onPress={() => router.back()} style={[styles.btn, { backgroundColor: theme.primary }]}>
            <Text style={styles.btnText}>Go Back</Text>
            </Pressable>
        </View>
      );
    }
    return (
      <View style={[styles.center, { backgroundColor: theme.background }]}>
        <Text style={{ color: theme.text, fontSize: theme.subtitle }}>Could not load the weather</Text>
        <Pressable onPress={() => refetch()} style={[styles.btn, { backgroundColor: theme.primary }]}>
            <Text style={styles.btnText}>Retry</Text>
            </Pressable>
      </View>
    );
  }

  return (
    <ScrollView style={{ flex: 1, backgroundColor: theme.background }} 
    contentContainerStyle={styles.container} 
    refreshControl={<RefreshControl refreshing={isRefetching} onRefresh={() => {refetch();}} />}>
      <Text style={{ color: theme.text, fontSize: theme.title, fontWeight: "bold" }}>{data.city.name}</Text>
      <Text style={{ color: theme.text, fontSize: 24, marginTop: 20 }}>Temp: {data.weather.temperature} °C</Text>
      <Text style={{ color: theme.text, fontSize: 20, marginTop: 10 }}>Humidity: {data.weather.humidity} %</Text>
      <Text style={{ color: theme.text, fontSize: 20, marginTop: 10 }}>Condition: {describeWeather(data.weather.weatherCode)}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: "center", alignItems: "center", padding: 20 },
  container: { padding: 20, alignItems: "center" },
  btn: { padding: 14, borderRadius: 8, marginTop: 20, minHeight: 44, justifyContent: "center" },
  btnText: { color: "#fff", fontWeight: "bold" },
});
