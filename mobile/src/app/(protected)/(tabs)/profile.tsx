import { XCard } from "@/components/ui/XCard";
import { XCol } from "@/components/ui/XCol";
import { XRow } from "@/components/ui/XRow";
import { XText } from "@/components/ui/XText";
import useAuth from "@/hooks/useAuth";
import { COLORS } from "@/theme/colors";
import { Ionicons } from "@expo/vector-icons";
import { Platform, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";


const prefs = [
  {
    title: "Informations personnelles",
    description: "Nom, phone, photo",
  },
  {
    title: "Informations médicales",
    description: "G. sanguin, maladies, médicaments",
  },
  {
    title: "Paramètres de Sos",
    description: "Volume, thème",
  },
  {
    title: "Langue",
    description: "Français",
  },
  {
    title:"Politique de confidentialité",
    description: "En savoir plus",
  }
]

export default function ProfileScreen() {

  const {user, logout} = useAuth()

  return (
    <SafeAreaView style = {styles.container}>
      {/* HEADER */}
      <XRow justify="space-between" width="100%" >
        <XText weight="900" size={18} > Profil </XText>
        <Ionicons name="pencil-outline" size={24} color={COLORS.primary} />
      </XRow>

      <XCard size={80} radius={60} style={{marginTop:18}}>
        <XText> </XText>
      </XCard>

      <XCol gap = {8} align="center" justify="center" style={{marginTop:18}}>
        <XText weight="900" size={24} >{user?.username}</XText>
        <XText>{user?.email}</XText>
        <XText onPress={logout} weight="900" color={COLORS.primary}>Log out</XText>
      </XCol>

      {/* PREFS */}
      <XCard width="100%" style={{marginTop:32}} >
        {prefs.map((pref, index) => (
          <XRow key={index} width="100%" justify="space-between" >
            <XCol justify="center" style={{paddingVertical: 8}} >
              <XText weight="600" size={18} >{pref.title}</XText>
              <XText weight="400" size={14} color={COLORS.grey_dark} >{pref.description}</XText>
              <View style={{height:1, backgroundColor:COLORS.grey_light}} />
            </XCol>
            <Ionicons name="chevron-forward" size={24} color={COLORS.primary} />
          </XRow>
        ))}
      </XCard>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    paddingHorizontal: 16,
    paddingTop: Platform.OS === "ios" ? 8 : 16,
    backgroundColor: COLORS.background,
  },
});
