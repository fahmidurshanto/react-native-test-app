import {
  Appearance,
  StyleSheet,
  Platform,
  SafeAreaView,
  ScrollView,
  FlatList,
  View,
  Text,
  Image,
} from "react-native";
import { Colors } from "../constants/theme";
import { MENU_ITEMS } from "../constants/MenuItems";
import MENU_IMAGES from "../constants/MenuImages";
import { Stack } from "expo-router";

export default function MenuScreen() {
  const colorScheme = Appearance.getColorScheme();

  const theme = colorScheme === "dark" ? Colors.dark : Colors.light;

  const styles = createStyles(theme, colorScheme);

  const Container = Platform.OS === "web" ? ScrollView : SafeAreaView;
  return (
    <Container>
      <FlatList
        data={MENU_ITEMS}
        keyExtractor={(item) => item.id.toString()}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.contentContainer}
        renderItem={({ item }) => {
          return <View style={styles.viewContainer}>
            <View style={styles.viewContainer}>
              <Text style={styles.contentTitle}>{item.title}</Text>
              <Text style={styles.contentDescription}>{item.description}</Text>
            </View>
            <Image source={MENU_IMAGES[item.id - 1]}></Image>
          </View>;
        }}
      />
    </Container>
  );
}

function createStyles(theme, colorScheme) {
  return StyleSheet.create({
    contentContainer: {
        paddingTop: 10,
        paddingBottom: 20,
        backgroundColor: theme.background,
    },
    viewContainer:{
        flex: 1,
        backgroundColor: theme.background,
        padding: 10,
        justifyContent: "center",
        alignItems: "center",
    },
    contentTitle: {
        fontSize: 24,
        fontWeight: "bold",
        color: theme.text,
        marginBottom: 10,
        textAlign: "center",
    },
    contentDescription: {
        fontSize: 16,
        color: "#fff",
        marginBottom: 20,
        textAlign: "center",
    }
  });
}
