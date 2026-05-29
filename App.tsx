import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View } from "react-native";
import { useFonts } from "expo-font";
import * as SplashScreen from "expo-splash-screen";
import React, { useEffect } from "react";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { BottomSheetModalProvider } from "@gorhom/bottom-sheet";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { NavigationContainer } from "@react-navigation/native";
import UserStack from "@/navigation/UserStack";

// Keep the splash screen visible while we fetch resources
SplashScreen.preventAutoHideAsync();

export default function App() {
  const [fontsLoaded, error] = useFonts({
    roobertpro_regular: require("./assets/fonts/roobertpro_regular.ttf"),
    roobertpro_medium: require("./assets/fonts/roobertpro_medium.otf"),
    roobertpro_semibold: require("./assets/fonts/roobertpro_semibold.ttf"),
    roobertpro_bold: require("./assets/fonts/roobertpro_bold.ttf"),
    tartuffo_regular: require("./assets/fonts/tartuffo_regular.otf"),
    tartuffo_medium: require("./assets/fonts/tartuffo_medium.otf"),
    tartuffo_bold: require("./assets/fonts/tartuffo_bold.otf"),
  });

  useEffect(() => {
    if (error) {
      console.log("Error loading fonts: ", error);
    }
    if (fontsLoaded) {
      console.log("Fonts loaded successfully");
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded, error]);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <BottomSheetModalProvider>
        <SafeAreaProvider>
          <NavigationContainer>
            <UserStack />
          </NavigationContainer>
        </SafeAreaProvider>
      </BottomSheetModalProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
});
