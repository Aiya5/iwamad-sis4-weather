import { useColorScheme } from "react-native";

export const lightTheme = {
  background: "#f0f4f8", 
  text: "#1e293b",       
  primary: "#3b82f6",    
  card: "#ffffff",    
  title: 32,
  subtitle: 18,
};

export const darkTheme = {
  background: "#0f172a", 
  text: "#f8fafc",       
  primary: "#60a5fa",    
  card: "#1e293b",      
  title: 32,
  subtitle: 18,
};

export function useTheme() {
    return useColorScheme() === "dark" ? darkTheme : lightTheme;
};