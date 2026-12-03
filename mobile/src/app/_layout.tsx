import useAuth from "@/hooks/useAuth";
import AuthProvider from "@/providers/auth-provider";
import { Stack } from "expo-router";
import { StatusBar } from "react-native";

function RootNavigator() {
  const {user, loading} = useAuth();

  return (
    <>
      <StatusBar barStyle="dark-content" />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />

        <Stack.Protected guard={!user && !loading}>
          <Stack.Screen name="(auth)" />
        </Stack.Protected>

        <Stack.Protected guard={user != null && !loading}>
          <Stack.Screen name="(protected)/(tabs)" />
        </Stack.Protected>
    </Stack>
    </>
  );
}

export default function RootLayout() {
  return (
    <AuthProvider>
      <RootNavigator />
    </AuthProvider>
  );
}