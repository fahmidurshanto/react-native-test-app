import { Text, View, StyleSheet, ImageBackground } from "react-native";
import React, { Component } from "react";
import img from "../../assets/images/coffee-icon.png";

export class explore extends Component {
  render() {
    return (
      <View style={styles.container}>
        <ImageBackground
                source={img}
                resizeMode="cover"
                style={styles.image}
        >
          <Text style={styles.text}>Contact</Text>
        </ImageBackground>
      </View>
    );
  }
}

export default explore;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "column",
  },
  image: {
    width: "100%",
    height: "100%",
    flex: 1,
    resizeMode: "cover",
    justifyContent: "center",
  },
  text: {
    color: "white",
    fontSize: 42,
    fontWeight: "bold",
    textAlign: "center",
    backgroundColor: "rgba(0,0,0,0.5)",
  },
});
