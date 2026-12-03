import { StyleSheet, Text, View } from "react-native";

import { router } from "expo-router";
import AuthButton from "../../components/AuthButton";
import OnboardingScreen from "../../components/OnboardingScreen";

export default function Index() {
  return (
    <View style={styles.container}>
      <View style={styles.logoContainer}>
        <View style={styles.mealLogo}>
          <Text style={styles.mealLogoText}>m</Text>
        </View>
        <Text style={styles.title}>mealOS</Text>
      </View>

      <OnboardingScreen />

      <AuthButton
        buttonText="Sign Up"
        onPress={() =>
          router.push({
            pathname: "/(auth)/AuthScreen",
            params: { mode: "signup" },
          })
        }
        loading={false}
        type="signup"
      />

      <AuthButton
        buttonText="Log in"
        onPress={() =>
          router.push({
            pathname: "/(auth)/AuthScreen",
            params: { mode: "login" },
          })
        }
        loading={false}
        type="login"
      />

      <AuthButton
        buttonText="Just look around"
        onPress={() =>
          router.push({
            pathname: "/Today",
            params: { mode: "guest" },
          })
        }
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
    width: 28,
    height: 28,
    borderRadius: 6,
    backgroundColor: "#E8362B",
    alignItems: "center",
    justifyContent: "center",
  },
  mealLogoText: {
    fontWeight: "bold",
    fontSize: 18,
    color: "#fff",
    textAlign: "center",
  },

  title: {
    fontWeight: "600",
    fontSize: 20,
    color: "#2d2d2d",
  },
});
