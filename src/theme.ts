import { useColorScheme, Platform } from "react-native";

export const lightTheme = {
    background: '#ffffff', 
    text: '#000000', 
    primary: '#1d4ed8', 
    title: 32, 
    subtitle: 18
};

export const darkTheme = { 
    backgroud: '#121212',
    text: '#ffffff',
    primary: '#3b82f6',
    title: 32,
    subtitle: 18
};

export function useTheme() {
    return useColorScheme() === "dark" ? darkTheme : lightTheme;
};