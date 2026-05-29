import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import React from "react";
import LoadingDots from "../global/LoadingDots";

type Props = {
  title: string;
  onPress: () => void;
  style?: any;
  isLoading?: boolean;
  icon?: React.ReactNode;
};

const AshButton = ({
  title,
  onPress,
  style,
  isLoading = false,
  icon,
}: Props) => {
  return (
    <TouchableOpacity
      activeOpacity={0.9}
      onPress={onPress}
      style={{
        backgroundColor: isLoading ? "#1f1f1f" : "#000",
        padding: 10,
        borderRadius: 5,
        width: "100%",
        height: 55,
        alignItems: "center",
        justifyContent: "center",
        marginVertical: 10,
      }}
    >
      {isLoading && (
        <LoadingDots
          size={10}
          bounceHeight={5}
          components={[
            <View
              style={{
                width: 10,
                height: 10,
                borderRadius: 5,
                marginHorizontal: 3,
                backgroundColor: "#c5c5c5",
              }}
            />,
            <View
              style={{
                width: 10,
                height: 10,
                borderRadius: 5,
                marginHorizontal: 3,
                backgroundColor: "#f2f2f2",
              }}
            />,
            <View
              style={{
                width: 10,
                height: 10,
                borderRadius: 5,
                marginHorizontal: 3,
                backgroundColor: "#d0d0d0",
              }}
            />,
          ]}
        />
      )}
      {!isLoading && (
        <View className="flex flex-row gap-1">
          {icon && icon}
          <Text style={{ color: "#fff", fontSize: 18, fontWeight: "500" }}>
            {title}
          </Text>
        </View>
      )}
    </TouchableOpacity>
  );
};

export default AshButton;

const styles = StyleSheet.create({});
