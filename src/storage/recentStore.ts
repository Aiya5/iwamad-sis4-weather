import AsyncStorage from "@react-native-async-storage/async-storage";
const KEY = "recent-searches";

export async function loadRecent(): Promise<string[]> {
  const val = await AsyncStorage.getItem(KEY);
  if (!val) return [];
  try { const parsed = JSON.parse(val); return Array.isArray(parsed) ? parsed : []; } catch { return []; }
}
export async function saveRecent(list: string[]): Promise<void> {
  await AsyncStorage.setItem(KEY, JSON.stringify(list));
}
