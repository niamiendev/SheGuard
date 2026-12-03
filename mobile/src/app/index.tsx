import { XCard } from "@/components/ui/XCard";
import { XCol } from "@/components/ui/XCol";
import { XRow } from "@/components/ui/XRow";
import { XText } from "@/components/ui/XText";
import useAuth from "@/hooks/useAuth";
import { COLORS } from "@/theme/colors";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useEffect } from "react";
import { ActivityIndicator, StyleSheet, View } from "react-native";


export default function Index() {
const router = useRouter()
const { isAuthenticated, loading } = useAuth();

useEffect(() => {
  if(loading) return;
  const timer = setTimeout(() => {
    const path = isAuthenticated ? "/(protected)/(tabs)/home" : "/(auth)/login"
    router.navigate(path)

  }, 1000);

  return () => clearTimeout(timer);
}, [loading, isAuthenticated, router]);

  return (
    <View style={styles.container}>
      <View style = {{flex: 1}} /> 

      <XCol  align="center" gap={16}>
        <Ionicons name="shield-outline" size={90} color={COLORS.white} />
        <XRow gap={0} justify="center">
          <XText weight={"900"} size={30} color={COLORS.white}>SHE</XText>
          <XCard paddingHorizontal={4} paddingVertical ={2} radius={24}>
            <XText align="center"  weight={"900"} size={30} color={COLORS.primary}>GUARD</XText>
          </XCard>
        </XRow>
      </XCol>

      <View style = {{flex: 1}} /> 
      <ActivityIndicator size={"large"} color={COLORS.white} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical:48,
    backgroundColor: COLORS.primary
  },
});
