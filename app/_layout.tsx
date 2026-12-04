import { Stack } from "expo-router"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { SafeAreaProvider } from "react-native-safe-area-context"
import { RecentSearchesProvider } from "../src/storage/RecentSearchesContext";
import { useTheme } from "../src/theme";

const queryClient = new QueryClient();

export default function RootLayout() {
  const theme = useTheme();
  return (
    <SafeAreaProvider>
      <QueryClientProvider client={queryClient}>
        <RecentSearchesProvider>
          <Stack   screenOptions={{headerStyle: {backgroundColor: theme.background,
          }, headerTintColor: theme.text, contentStyle: {backgroundColor: theme.background,},}}>
            <Stack.Screen name="index" options={{ title: "Weather Search" }} />
            <Stack.Screen name="weather/[city]" options={{ title: "Weather" }} />
          </Stack>
        </RecentSearchesProvider>
      </QueryClientProvider>
    </SafeAreaProvider>
  );
}