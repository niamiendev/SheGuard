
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

export default function LoginScreen() {

  const router = useRouter()
  const { login } = useAuth()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)

  const checkEmailAndPassword = () => {
    if(email.trim() === "" || password.trim() === ""){
      Alert.alert("Erreur de connexion", "Veuillez remplir tous les champs.");
      return false;
    }
    return true;
  }

  const connexionHandleClick = async () =>{
    setLoading(true);
    try {
      if(!checkEmailAndPassword()){
        return;
      }

      await login(email, password)
      router.replace("/(protected)/(tabs)/home");
   
    } catch (error) {
      console.log(error)
      Alert.alert("Erreur de connexion", "Veuillez vérifier vos identifiants et réessayer.");
    }finally{
      setLoading(false);
    }
      
  }

  const googleHandleClick = () => {
  }

  const registerHandleClick = () => {
    router.navigate("/(auth)/register")
  }

  const forgotHandleClick = () => {
    router.navigate("/(auth)/forgot")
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
          <XText weight={"900"} size={28} color={COLORS.text}>Bienvenue</XText>
          <XText weight={"400"} size={12} color={COLORS.text}>Se connecter pour être protéger</XText>
        </XCol>
        <XSpace size={8} />

        <XButton 
          style={styles.google}
          backgroundColor={COLORS.white}
          title="Continuez avec Google" 
          textColor={COLORS.text}
          onPress={googleHandleClick} 
          radius={24}
        />
        <XRow>
          <View style = {styles.horizontal} />
          <XText weight={"400"} size={12} color={COLORS.text}>ou avec email</XText>
          <View style = {styles.horizontal}  />
        </XRow>

        <XCol width={"100%"}>
          <XInput 
            label="Email" 
            placeholder="ton@example.com"
            value={email}
            onChangeText={setEmail}
          />
          <XInput 
            label="Mot de passe" 
            placeholder="ton mot de passe" 
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />
        </XCol>
        
        <XSpace size={4} />
        
        <XCol align="flex-end" width={"100%"}>
          <XText onPress={forgotHandleClick}  weight={"600"} size={14} color={COLORS.primary}>Mot de passe oublié?</XText>
        </XCol>

        <XSpace size={12} />
        
        <XButton
          loading={loading}
          backgroundColor={COLORS.primary}
          title="Se connecter" 
          textColor={COLORS.white}
          onPress={connexionHandleClick} 
          radius={24}
        />
        <View style = {{ flex : 1 }} />
        <XRow justify="center">
          <XText weight={"400"} size={12} color={COLORS.text}>Nouveau sur SheGuard?</XText>
          <XText onPress={registerHandleClick} weight={"800"} size={12} color={COLORS.primary}>S'inscrire</XText>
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
    paddingHorizontal: 16,
    backgroundColor: COLORS.background,
  },

  content: {
    flexGrow: 1,
    justifyContent: "center",
    gap: 12,
    paddingVertical: 20,  
  },

  google: {
    borderWidth: 1,
    borderColor: COLORS.grey_light,
  },

  horizontal: {
    flex: 1,
    height: 1,
    backgroundColor: COLORS.grey_dark,
  },
});

