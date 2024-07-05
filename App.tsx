import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View } from "react-native";
import { useFonts } from "expo-font";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";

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
    <View style={styles.container}>
      <Text
        style={{
          fontFamily: "tartuffo_bold",
          fontSize: 45,
        }}
      >
        Heading
      </Text>
      <Text
        style={{
          fontFamily: "roobertpro_medium",
          fontSize: 25,
        }}
      >
        Subheading
      </Text>
      <StatusBar style="auto" />
    </View>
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
