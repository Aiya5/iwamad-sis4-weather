import { Stack } from "expo-router"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { SafeAreaProvider } from "react-native-safe-area-context"
import { RecentSearchesProvider } from "../src/storage/RecentSearchesContext";

const queryClient = new QueryClient();

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <QueryClientProvider client={queryClient}>
        <RecentSearchesProvider>
          <Stack>
            <Stack.Screen name="index" options={{ title: "Weather Search" }} />
            <Stack.Screen name="weather/[city]" options={{ title: "Weather" }} />
          </Stack>
        </RecentSearchesProvider>
      </QueryClientProvider>
    </SafeAreaProvider>
  );
}