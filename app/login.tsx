import { GoogleSignin } from "@react-native-google-signin/google-signin";
import { useRouter } from "expo-router";
import React, { useEffect } from "react";
import { Alert, Button, StyleSheet, Text, View } from "react-native";
import { useUser } from "../contexts/UserContext";

export default function LoginScreen() {
  const { setUser } = useUser();
  const router = useRouter();
  

  useEffect(() => {
   GoogleSignin.configure({
  webClientId: "143903389655-d883e718emq5tbenofgslpbo7gjmhefs.apps.googleusercontent.com", // ✅ Web Client ID
  offlineAccess: true,
});
  }, []);

  const signIn = async () => {
    try {
      await GoogleSignin.hasPlayServices();
      const userInfo = await GoogleSignin.signIn();

        const user = {
          id: userInfo.data?.user.id,
          name: userInfo.data?.user.name ?? "",
          email: userInfo.data?.user.email,
          photo: userInfo.data?.user.photo ?? "",
        };

        setUser(user);
       
        
      
        router.replace("/home");
       Alert.alert("Sign-In Successful", userInfo.data?.user.email);
      console.log("Sign-In Successful: ");
    } catch (error: any) {
      console.error("Google Sign-In error:", error);
      Alert.alert("Sign-In Error", error.message || "Something went wrong.");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Welcome to Calm</Text>
      <Button title="Sign in with Google" onPress={signIn} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  heading: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },
});
