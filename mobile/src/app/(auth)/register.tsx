
import { XButton } from "@/components/ui/XButton";
import { XCol } from "@/components/ui/XCol";
import { XInput } from "@/components/ui/XInput";
import { XRow } from "@/components/ui/XRow";
import { XSpace } from "@/components/ui/XSpace";
import { XText } from "@/components/ui/XText";
import useAuth from "@/hooks/useAuth";
import { COLORS } from "@/theme/colors";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Alert, Keyboard, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, TouchableWithoutFeedback, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function RegisterScreen() {

  const router = useRouter()
  const { register } = useAuth()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [username, setUsername] = useState("")
  const [loading, setLoading] = useState(false)

  const checkUsernameEmailAndPassword = () => {
    if(username.trim() === "" || email.trim() === "" || password.trim() === ""){
      Alert.alert("Erreur de connexion", "Veuillez remplir tous les champs.");
      return false;
    }
    return true;
  }

  const handleRegisterClick = () => {
    setLoading(true);
    try {
      if(!checkUsernameEmailAndPassword()){
        return;
      }
      register(username, email, password)
      
      router.back();
   
    } catch (error) {
      console.log(error)
      Alert.alert("Erreur de connexion", "Veuillez vérifier vos identifiants et réessayer.");
    }finally{
      setLoading(false);
    }
    
  }

  const handleBackClick = () => {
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
        <XInput value={username} onChangeText={setUsername} label="Nom d'utilisateur" placeholder="Gabin123"/>
        <XInput value={email} onChangeText={setEmail} label="Email" placeholder="ton@example.com"/>
        <XInput value={password} onChangeText={setPassword} label="Mot de passe" placeholder="mot de passe" />
      </XCol>

        <XSpace size={12} />

      <XButton
        loading={loading}
        backgroundColor={COLORS.primary}
        title="S'inscrire" 
        textColor={COLORS.white}
        onPress={handleRegisterClick} 
        radius={24}
      />
      <View style = {{ flex : 1 }} />
      <XRow justify="center">
        <XText weight={"400"} size={12} color={COLORS.text}>Déjà un compte sur SheGuard?</XText>
        <XText onPress={handleBackClick} weight={"800"} size={12} color={COLORS.primary}>Connectez-vous</XText>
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

