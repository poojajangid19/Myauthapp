import { GoogleSignin } from '@react-native-google-signin/google-signin';
import { useRouter } from 'expo-router';
import { Button, Image, Text, View } from 'react-native';
import { useUser } from '../contexts/UserContext';

export default function HomeScreen() {
  const { user, setUser } = useUser();
  const router = useRouter();

  const signOut = async () => {
    await GoogleSignin.signOut();
    setUser(null);
    router.replace('/'); // Go back to login
  };

  if (!user) return <Text>Loading...</Text>;

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Image source={{ uri: user.photo }} style={{ width: 80, height: 80, borderRadius: 40 }} />
      <Text>Welcome, {user.name}</Text>
      <Text>{user.email}</Text>
      <Button title="Sign out" onPress={signOut} />
    </View>
  );
}
