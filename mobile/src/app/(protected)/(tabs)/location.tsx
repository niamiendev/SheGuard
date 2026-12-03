import useAuth from "@/hooks/useAuth";
import { StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function LocationScreen() {

  const {user} = useAuth()


  return (
    <SafeAreaView style = {styles.container}>
      <Text>{user?.username}</Text>
      <Text>{user?.email}</Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
  },


});
