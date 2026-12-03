import { XCard } from "@/components/ui/XCard";
import { XCol } from "@/components/ui/XCol";
import { XRow } from "@/components/ui/XRow";
import { XText } from "@/components/ui/XText";
import useAuth from "@/hooks/useAuth";
import { COLORS } from "@/theme/colors";
import { Ionicons } from "@expo/vector-icons";
import { Platform, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HomeScreen() {

  const {user} = useAuth()


  return (
    <SafeAreaView style = {styles.container}>
      {/* HEADER */}
      <XRow justify="space-between" width="100%" >
        <Ionicons name="apps" size={24} color={COLORS.primary} />
        <XText weight="900" size={18} >
          Accueil
        </XText>
        <XCard radius={30}>
          <XText> </XText>
        </XCard>
      </XRow>
      {/* CONTENT */}
      <XCol justify="center" align="center" style={{marginTop: 32}} gap={24}>
        <XText weight="900" size={24} >
          Es-tu en danger {user?.username}?
        </XText>
        <XText width="200" color={COLORS.grey_dark} weight="400" size={14} align="center">
          Maintenez le bouton de SOS pendant 3 secondes.
        </XText>
      </XCol>
      <View style={{flex:1, justifyContent:"center", alignItems:"center"}}>
        
      </View>
      <XRow  width="100%"  justify="space-between" style={{ marginVertical: 32, marginHorizontal: 16}} >
   
          <XRow width={130} justify="center" backgroundColor={COLORS.primary} padding={8} gap={8} radius={24}>
            <Ionicons name="call-outline" size={24} color={COLORS.white} />
            <XText weight="600" color={COLORS.white} size={16} >Appel</XText>
          </XRow>
   
          <XRow width={130} justify="center" backgroundColor={COLORS.primary} padding={8} gap={8} radius={24}>
            <Ionicons name="location-outline" size={24} color={COLORS.white} />
            <XText weight="600" color={COLORS.white} size={16} >Position</XText>
          </XRow>
      
      </XRow>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    alignItems: "center",
    //justifyContent: "center",
    paddingHorizontal: 16,
    paddingTop: Platform.OS === "ios" ? 8 : 16,
    backgroundColor: COLORS.background,
  },

});
