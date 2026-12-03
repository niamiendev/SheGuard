import useAuth from "@/hooks/useAuth";
import { StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ProfileScreen() {

  const {user, logout} = useAuth()


  return (
    <SafeAreaView style = {styles.container}>
      <Text>{user?.username}</Text>
      <Text>{user?.email}</Text>
      <Text onPress={logout}>Logout</Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
  },


});
