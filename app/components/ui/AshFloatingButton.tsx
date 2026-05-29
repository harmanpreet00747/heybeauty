import { Pressable, StyleSheet, Text, View } from "react-native";
import React from "react";
import { Colors } from "@/constants/colors";
import AshIcon from "./AshIcon";

type Props = {
  title?: string;
  icon?: React.ReactNode;
  onPress: () => void;
  backgroundColor?: string;
  color?: string;
};

const AshFloatingButton = ({
  title,
  icon,
  onPress,
  backgroundColor = "#2a002f",
  color = Colors.white,
}: Props) => {
  if (!icon) {
    icon = <AshIcon type="Feather" name="plus" size={25} color="#fff" />;
  }
  return (
    <Pressable
      style={[styles.fab, { backgroundColor: backgroundColor }]}
      onPress={onPress}
    >
      <View className="flex flex-row">
        {icon && <View style={{ marginHorizontal: 5 }}>{icon}</View>}
      </View>
    </Pressable>
  );
};

export default AshFloatingButton;

const styles = StyleSheet.create({
  fab: {
    position: "absolute",
    bottom: 15,
    right: 15,
    backgroundColor: Colors.dark,
    padding: 10,
    width: 55,
    height: 55,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 50,
  },
});
