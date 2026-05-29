import { FlatList, Image, StyleSheet, Text, View } from "react-native";
import React from "react";
import AshPage from "@/components/ui/AshPage";
import { Colors } from "@/constants/colors";
import SalonTile from "@/components/SalonTile";

const recentlyViewed = [
  {
    id: "123",
    name: "Amber Gents Salon Amber Gents Salon",
    rating: 4.5,
    numberOfRatings: 120,
    address: "Al Wakra, Doha",
    tag: "Salon",

    image:
      "https://images.pexels.com/photos/705255/pexels-photo-705255.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
  },
  {
    id: "124",
    name: "Glamour Glow Spa",
    rating: 4.5,
    numberOfRatings: 120,
    address: "Al Wakra, Doha",
    tag: "Spa",

    image:
      "https://images.pexels.com/photos/5069494/pexels-photo-5069494.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
  },
  {
    id: "125",
    name: "Elegance Edge Salon & Spa",
    rating: 4.5,
    numberOfRatings: 120,
    address: "Al Wakra, Doha",
    tag: "Salon",

    image:
      "https://images.pexels.com/photos/5240820/pexels-photo-5240820.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
  },
];

const trending = [
  {
    id: "123",
    name: "Elegance Edge Salon & Spa",
    rating: 4.5,
    numberOfRatings: 120,
    address: "Al Wakra, Doha",
    tag: "Salon",

    image:
      "https://images.pexels.com/photos/1813272/pexels-photo-1813272.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: "124",
    name: "Tranquil Touch Beauty Bar",
    rating: 4.5,
    numberOfRatings: 120,
    address: "Al Wakra, Doha",
    tag: "Salon",

    image:
      "https://images.pexels.com/photos/696285/pexels-photo-696285.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
  },
  {
    id: "125",
    name: "Radiant Reflections Salon",
    rating: 4.5,
    numberOfRatings: 120,
    address: "Al Wakra, Doha",
    tag: "Salon",

    image:
      "https://images.pexels.com/photos/696287/pexels-photo-696287.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
  },
];

const recommended = [
  {
    id: "123",
    name: "Posh Pallette Hair Studio",
    rating: 4.5,
    numberOfRatings: 120,
    address: "Al Wakra, Doha",
    tag: "Salon",

    image:
      "https://images.pexels.com/photos/3993310/pexels-photo-3993310.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
  },
  {
    id: "124",
    name: "Serenity Spa & Salon",
    rating: 4.5,
    numberOfRatings: 120,
    address: "Al Wakra, Doha",
    tag: "Salon",

    image:
      "https://images.pexels.com/photos/3738340/pexels-photo-3738340.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
  },
  {
    id: "125",
    name: "Blissful Beauty Lounge",
    rating: 4.5,
    numberOfRatings: 120,
    address: "Al Wakra, Doha",
    tag: "Salon",

    image:
      "https://images.pexels.com/photos/3993443/pexels-photo-3993443.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
  },
];

const Home = () => {
  return (
    <AshPage
      isBackButton={false}
      title=""
      leading={
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>N</Text>
        </View>
      }
    >
      <View>
        <Text style={styles.heading}>Hey, Narendra</Text>
      </View>

      <View>
        <Text style={styles.sectionHeading}>Recently viewed</Text>
        <FlatList
          style={{ marginHorizontal: -20, paddingLeft: 20, paddingRight: 20 }}
          horizontal
          showsHorizontalScrollIndicator={false}
          data={recentlyViewed}
          renderItem={({ item }) => {
            return <SalonTile {...item} />;
          }}
          keyExtractor={(item) => item.id}
        />
      </View>

      <View>
        <Text style={styles.sectionHeading}>Recommended</Text>
        <FlatList
          style={{ marginHorizontal: -20, paddingLeft: 20, paddingRight: 20 }}
          horizontal
          showsHorizontalScrollIndicator={false}
          data={recommended}
          renderItem={({ item }) => {
            return <SalonTile {...item} />;
          }}
          keyExtractor={(item) => item.id}
        />
      </View>

      <View>
        <Text style={styles.sectionHeading}>Trending</Text>
        <FlatList
          style={{ marginHorizontal: -20, paddingLeft: 20, paddingRight: 20 }}
          horizontal
          showsHorizontalScrollIndicator={false}
          data={trending}
          renderItem={({ item }) => {
            return <SalonTile {...item} />;
          }}
          keyExtractor={(item) => item.id}
        />
      </View>

      <View>
        <Text style={styles.sectionHeading}>Categories</Text>
        <Image
          source={require("../../assets/categories.jpg")}
          style={{
            width: "100%",
            height: "45%",
            objectFit: "fill",
          }}
        />
      </View>
      <View style={{ height: 1000 }}></View>
    </AshPage>
  );
};

export default Home;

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
  heading: {
    fontSize: 30,
    fontFamily: "tartuffo_bold",
  },

  sectionHeading: {
    marginTop: 45,
    marginBottom: 20,
    fontSize: 22,
    fontFamily: "roobertpro_semibold",
  },
});
