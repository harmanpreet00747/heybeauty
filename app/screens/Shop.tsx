import { StyleSheet, Text, View } from "react-native";
import React from "react";
import AshPage from "@/components/ui/AshPage";
import { Colors } from "@/constants/colors";
import AshIcon from "@/components/ui/AshIcon";

const Shop = () => {
  return (
    <AshPage
      title="Store"
      isBackButton={false}
      contentPadding={10}
      leading={
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>N</Text>
        </View>
      }
    >
      <View
        style={{
          marginTop: 50,
          marginHorizontal: 20,
          height: 250,
          borderRadius: 10,
          borderWidth: 2,
          borderColor: Colors.border,
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <View
          style={{
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <AshIcon
            type="Feather"
            name="shopping-bag"
            size={40}
            color={Colors.pink}
          />
          <Text
            style={{
              fontSize: 22,
              fontFamily: "roobertpro_bold",
              marginTop: 20,
              marginVertical: 10,
            }}
          >
            Store Currently Unavailable
          </Text>
          <Text
            style={{
              fontSize: 16,

              fontFamily: "roobertpro_regular",
              color: "#999",
            }}
          >
            Please check back later
          </Text>
        </View>
      </View>
    </AshPage>
  );
};

export default Shop;

const styles = StyleSheet.create({
  avatar: {
    marginTop: -20,
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: Colors.pink,
    justifyContent: "center",
    alignItems: "center",
  },
  avatarText: {
    color: Colors.white,
    fontSize: 18,
    fontWeight: "bold",
  },
});
