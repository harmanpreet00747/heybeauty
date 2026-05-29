import { Image, StyleSheet, Text, View } from "react-native";
import React from "react";
import { Colors } from "@/constants/colors";
import AshIcon from "./ui/AshIcon";

type SalonTileProps = {
  id: string;
  name: string;
  tag?: string;
  rating?: number;
  address?: string;
  numberOfRatings?: number;
  image?: string;
};

const SalonTile = ({
  name,
  tag,
  rating,
  address,
  image,
  numberOfRatings,
}: SalonTileProps) => {
  return (
    <View
      style={{
        width: 240,
        height: 250,
        borderColor: Colors.border,
        borderWidth: 1,
        borderRadius: 10,
        margin: 10,
        flex: 1,
        flexDirection: "column",
      }}
    >
      <Image
        style={{
          borderTopLeftRadius: 10,
          borderTopRightRadius: 10,
          width: "100%",
          height: "50%",
          objectFit: "cover",
        }}
        source={{
          uri: image,
        }}
      />
      <Text numberOfLines={1} ellipsizeMode="tail" style={styles.heading}>
        {name}
      </Text>
      <View style={{ flexDirection: "row", paddingLeft: 10 }}>
        <Text style={{ fontFamily: "roobertpro_bold", paddingRight: 5 }}>
          {rating}
        </Text>
        <AshIcon type="Ionicons" name="star" size={14} color={Colors.black} />
        <Text
          style={{
            color: Colors.black,
          }}
        >
          {" "}
          ({numberOfRatings})
        </Text>
      </View>
      <Text
        style={{
          fontFamily: "roobertpro_regular",
          paddingLeft: 10,
          paddingTop: 5,
          color: "#777",
          fontSize: 15,
        }}
      >
        {address}
      </Text>
      <View
        style={{
          borderRadius: 15,
          borderWidth: 1,
          borderColor: "#b9b8b8",
          paddingVertical: 3,

          paddingHorizontal: 10,
          alignSelf: "flex-start",
          marginLeft: 10,
          marginTop: 5,
        }}
      >
        <Text style={{ color: "#3a3a3a" }}>{tag}</Text>
      </View>
    </View>
  );
};

export default SalonTile;

const styles = StyleSheet.create({
  heading: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    marginTop: 5,
    width: "100%",
    fontSize: 18,
    fontFamily: "roobertpro_semibold",
  },
});
