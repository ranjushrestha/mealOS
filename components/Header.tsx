import { Image } from "expo-image";
import { router } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

export const Header = () => {
  return (
    <View style={styles.headerContainer}>
      <Image
        source={require("../assets/images/meal.svg")}
        style={styles.image}
        contentFit="contain"
      />

      <Pressable
        style={styles.pressable}
        onPress={() =>
          router.push({
            pathname: "/(auth)/AuthScreen",
            params: { mode: "signup" },
          })
        }
      >
        <Text style={styles.text}>Sign up</Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  headerContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 12,
  },
  image: {
    width: 100,
    height: 100,
  },
  pressable: {
    backgroundColor: "#fff",
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 999,
    borderWidth: 0.5,
    borderColor: "#afa9a9",
  },
  text: {
    color: "#000",
    fontWeight: 700,
    fontSize: 16,
  },
});
