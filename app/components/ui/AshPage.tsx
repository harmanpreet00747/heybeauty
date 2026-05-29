import {
  Dimensions,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import React, { useEffect } from "react";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";
import { Colors } from "@/constants/colors";
import { useNavigation, useTheme } from "@react-navigation/native";
import { StatusBar } from "expo-status-bar";
import Animated, {
  Extrapolation,
  interpolate,
  interpolateColor,
  useAnimatedScrollHandler,
  useAnimatedStyle,
  useSharedValue,
} from "react-native-reanimated";
import AshIcon from "./AshIcon";

export const constants = {
  padding: 16,
  margin: 10,
  titleSize: 28,
  textSize: 20,
  subtextSize: 18,
  headerButtonWidth: 40,

  name: "Developer",
  membersCount: 2,
};

type AshPageProps = {
  children: React.ReactNode;
  isBackButton?: boolean;
  title: string;
  subTitle?: string;
  leading?: React.ReactNode;
  trailing?: React.ReactNode;
  footer?: React.ReactNode;
  keyBoardBackTap?: boolean;
  contentPadding?: number;
};

const { height: sHeight, width: sWidth } = Dimensions.get("screen");

const AshPage = ({
  children,
  isBackButton = true,
  title,
  subTitle,
  leading,
  trailing,
  keyBoardBackTap = true,
  contentPadding = 20,
  footer,
}: AshPageProps) => {
  const { colors, dark } = useTheme();
  const navigation = useNavigation();
  const scrollY = useSharedValue(0);
  const offsetValue = 50;
  const { bottom, top } = useSafeAreaInsets();

  const handleScroll = useAnimatedScrollHandler((e) => {
    scrollY.value = e.contentOffset.y;
    // console.log("scrollY: ", scrollY.value);
  });

  const headerTitleAnimation = useAnimatedStyle(() => {
    const opacity = interpolate(
      scrollY.value,
      [0, 15, offsetValue],
      [0, 0, 1],
      Extrapolation.CLAMP
    );
    const translateY = interpolate(
      scrollY.value,
      [0, 15, offsetValue],
      [5, 5, 0],
      Extrapolation.CLAMP
    );

    return {
      opacity,
      transform: [{ translateY }],
    };
  });

  const headerBottomBorder = useAnimatedStyle(() => {
    const bColor = interpolateColor(
      scrollY.value,
      [0, 25, offsetValue],
      ["#46464600", "#46464600", Colors.border]
    );

    return {
      borderBottomColor: bColor,
      borderBottomWidth: 1.2,
    };
  });

  useEffect(() => {
    console.log("dark mode: ", dark);
    console.log("colors: ", colors);
  }, []);

  return (
    <View style={[styles.container, { backgroundColor: Colors.white }]}>
      <StatusBar style={dark ? "light" : "dark"} />
      <Animated.View style={[styles.header, headerBottomBorder]}>
        {isBackButton && (
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <AshIcon type="Feather" name="arrow-left" />
          </TouchableOpacity>
        )}
        {leading && <View style={styles.showMoreButton}>{leading}</View>}

        <Animated.View
          style={[
            styles.headerView,
            { width: isBackButton ? sWidth - 100 : sWidth },
            headerTitleAnimation,
          ]}
        >
          <Text style={[styles.headerTitle]}>{title}</Text>
        </Animated.View>
      </Animated.View>
      <Animated.ScrollView
        onScroll={handleScroll}
        bounces={false}
        automaticallyAdjustKeyboardInsets={true}
        automaticallyAdjustContentInsets={true}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps={keyBoardBackTap ? "handled" : "never"}
      >
        <View
          style={{
            paddingHorizontal: contentPadding,
          }}
        >
          <Text style={styles.headerTitle2}>{title}</Text>

          {children}
          <View className="h-[100px]"></View>
        </View>
      </Animated.ScrollView>

      {footer && <View style={[styles.footer]}>{footer}</View>}
    </View>
  );
};

export default AshPage;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  backButton: {
    width: constants.headerButtonWidth,
    alignItems: "center",
    justifyContent: "center",
    // marginTop: constants.padding,
  },
  headerView: {
    alignItems: "center",
    // marginTop: constants.padding,
  },
  headerTitle: {
    fontSize: 18,
    marginTop: 5,

    fontFamily: "roobertpro_bold",
    marginHorizontal: 20,
  },
  headerTitle2: {
    fontSize: 24,

    fontFamily: "roobertpro_bold",
    marginHorizontal: 20,
  },
  header: {
    paddingTop: 50,
    width: "100%",
    height: 90,
    paddingHorizontal: 8,
    zIndex: 1,
    flexDirection: "row",
    alignItems: "baseline",
  },
  showMoreButton: {
    alignItems: "center",
    justifyContent: "center",
    position: "absolute",
    top: Platform.OS === "ios" ? 66 : 76,
    right: constants.padding,
    zIndex: 1,
  },
  footer: {
    position: "absolute",
    bottom: 0,
    width: "100%",
    backgroundColor: "white",
    borderTopWidth: 1.3,
    borderTopColor: Colors.border,
    paddingHorizontal: 10,
    paddingTop: 5,
  },
});
