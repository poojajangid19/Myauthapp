import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { UserProvider } from "../contexts/UserContext";

export default function Layout() {
  return (
    <UserProvider>
      <Stack screenOptions={{ headerShown: false }} />
      <StatusBar style="auto" />
    </UserProvider>
  );
}
