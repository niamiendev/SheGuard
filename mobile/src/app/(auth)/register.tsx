
import { XButton } from "@/components/ui/XButton";
import { XCol } from "@/components/ui/XCol";
import { XInput } from "@/components/ui/XInput";
import { XRow } from "@/components/ui/XRow";
import { XSpace } from "@/components/ui/XSpace";
import { XText } from "@/components/ui/XText";
import { COLORS } from "@/theme/colors";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Keyboard, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, TouchableWithoutFeedback, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function RegisterScreen() {

  const router = useRouter()

  const googleHandleClick = () => {

  }
  const registerHandleClick = () => {

  }

  const loginHandleClick = () => {
    if(router.canGoBack()) router.back()
  }

  return (
    <SafeAreaView style = {styles.container}>
      <KeyboardAvoidingView
        style={{ flex: 1, width: "100%" }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={0}
      >
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <ScrollView
            contentContainerStyle={styles.content}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
        <View style = {{ flex : 1 }} />

      <XCol gap={0} align="center">
        <Ionicons name="shield-outline" size={50} color={COLORS.primary} />
        <XText weight={"900"} size={20} color={COLORS.primary}>SHEGUARD</XText>
      </XCol>
      <XSpace size={12} />

      <XCol align="center" gap={8}>
        <XText weight={"900"} size={28} color={COLORS.text}>Bon Retour</XText>
        <XText weight={"400"} size={12} color={COLORS.text}> Créer un compte</XText>
      </XCol>

      <XCol width={"100%"}>
        <XInput label="Nom d'utilisateur" placeholder="Gabin123"/>
        <XInput label="Email" placeholder="ton@example.com"/>
        <XInput label="Mot de passe" placeholder="mot de passe" />
      </XCol>

        <XSpace size={12} />

      <XButton
        backgroundColor={COLORS.primary}
        title="S'inscrire" 
        textColor={COLORS.white}
        onPress={registerHandleClick} 
        radius={24}
      />
      <View style = {{ flex : 1 }} />
      <XRow justify="center">
        <XText weight={"400"} size={12} color={COLORS.text}>Déjà un compte sur SheGuard?</XText>
        <XText onPress={loginHandleClick} weight={"800"} size={12} color={COLORS.primary}>Connectez-vous</XText>
      </XRow>

    </ScrollView>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding:16,
    gap:16,
    //justifyContent:"center",
    alignItems:"center",
    backgroundColor: COLORS.background
  },
  content: {
    flexGrow: 1,
    justifyContent: "center",
    gap: 12,
    paddingVertical: 20,
  },
  google: {
    borderWidth:1,
    borderColor:COLORS.grey_dark
  },
  horizontal:{
    flex:1,
    borderWidth:1,
    borderColor: COLORS.grey_dark,
    gap:8
  }
});

