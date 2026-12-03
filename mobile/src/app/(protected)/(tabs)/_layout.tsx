
import { COLORS } from "@/theme/colors";
import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: COLORS.white,
        tabBarInactiveTintColor: COLORS.grey_light,
        tabBarStyle: {
        backgroundColor: COLORS.primary,
        /*position: "absolute",
        marginHorizontal: 16,
        bottom: 16,
        borderRadius: 32,
        borderTopWidth: 0,
        height: 64,*/
      },
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: "Accueil",
          tabBarLabel: "Accueil",
          tabBarIcon: ({ focused, color, size }) => (
            <Ionicons
              name={focused ? "home" : "home-outline"}
              color={color as string}
              size={size}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="emergency"
        options={{
          title: "Urgence",
          tabBarLabel: "Urgence",
          tabBarIcon: ({ focused, color, size }) => (
            <Ionicons
              name={focused ? "warning" : "warning-outline"}
              color={color as string}
              size={size}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="location"
        options={{
          title: "Localisation",
          tabBarLabel: "Localisation",
          tabBarIcon: ({ focused, color, size }) => (
            <Ionicons
              name={focused ? "location" : "location-outline"}
              color={color as string}
              size={size}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="profile"
        options={{
          title: "Profil",
          tabBarLabel: "Profil",
          tabBarIcon: ({ focused, color, size }) => (
            <Ionicons
              name={focused ? "person" : "person-outline"}
              color={color as string}
              size={size}
            />
          ),
        }}
      />
    </Tabs>
  );
}
