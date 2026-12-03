import { StyleSheet, View } from "react-native";
import AuthSegment from "../../../components/AuthSegment";
import BackButton from "../../../components/BackButton";

const AuthScreen = () => {
  return (
    <View style={styles.authContainer}>
      <BackButton />
      <AuthSegment />
    </View>
  );
};
export default AuthScreen;

const styles = StyleSheet.create({
  authContainer: {
    flex: 1,
    padding: 14,
  },
  backContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 2,
  },
  backText: {
    fontSize: 16,
    color: "#E8362B",
  },
});
