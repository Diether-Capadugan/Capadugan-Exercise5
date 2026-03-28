import { Stack } from "expo-router";
import { ThemeProvider } from "../context/ThemeContext";

export default function RootLayout() {
  return (
    <ThemeProvider>
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: "#000814" },
          headerTintColor: "#fff",
          headerTitleStyle: { fontWeight: "bold", fontSize: 18 },
          headerShadowVisible: false,
        }}
      >
        <Stack.Screen name="index" options={{ title: "Sign In" }} />
        <Stack.Screen name="RegisterScreen" options={{ title: "Register" }} />
        <Stack.Screen name="SetupScreen" options={{ title: "Profile Setup" }} />
        <Stack.Screen name="HomeScreen" options={{ title: "Homepage" }} />
      </Stack>
    </ThemeProvider>
  );
}
