import { Image } from "expo-image";
import { StyleSheet, Text, View } from "react-native";

import { router } from "expo-router";
import AuthButton from "../../components/AuthButton";
import AuthDescription from "../../components/AuthDescription";
import PaginationIndicator from "../../components/PaginationIndicator";

export default function Index() {
  return (
    <View style={styles.container}>
      <View style={styles.logoContainer}>
        <Image
          source="http://192.168.20.132:8081/icon.png"
          style={styles.mealLogo}
          contentFit="contain"
        />
        <Text style={styles.title}>mealOS</Text>
      </View>

      <View style={styles.heroContainer}>
        <Image
          source="https://t3.ftcdn.net/jpg/07/15/05/94/360_F_715059413_Z7v5jjypeRUbGBhyy4rksxvXArynoM6P.jpg"
          style={styles.heroImage}
          contentFit="cover"
        />

        <AuthDescription
          authTitle="Hassle-free breakfasts"
          authDescription="Pin your family's usuals and school mornings sort themselves. Nobody scrambles."
        />
      </View>

      <PaginationIndicator total={3} activeIndex={2} />

      <AuthButton
        buttonText="Sign Up"
        onPress={() => router.push("/(auth)/SignUp")}
        loading={false}
        type="signup"
      />

      <AuthButton
        onPress={() => router.push("/(auth)/Login")}
        buttonText="Log in"
        loading={false}
        type="login"
      />

      <AuthButton
        buttonText="Just look around"
        onPress={() => console.log("Guest button pressed")}
        loading={false}
        type="guest"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 12,
    paddingTop: 8,
    paddingBottom: 24,
  },

  logoContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    alignSelf: "flex-start",
    gap: 10,
    margin: 4,
  },

  mealLogo: {
    width: 50,
    height: 50,
  },

  title: {
    fontWeight: "700",
    fontSize: 20,
    color: "#222222",
  },

  heroContainer: {
    // width: "100%",
    // flex: 1,
    // justifyContent: "center",
    marginTop: 12,
  },

  heroImage: {
    width: "100%",
    height: 350,
    borderRadius: 18,
    marginBottom: 24,
  },
});
