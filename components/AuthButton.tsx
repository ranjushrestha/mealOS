import { ActivityIndicator, Pressable, StyleSheet, Text } from "react-native";

interface Props {
  loading: boolean;
  onPress: () => void;
  buttonText: string;
  type: "signup" | "login" | "guest";
}

const AuthButton = ({ loading, onPress, buttonText, type }: Props) => {
  const isSignup = type === "signup";
  const isGuest = type === "guest";

  return (
    <Pressable
      style={[
        isGuest ? styles.guestButton : styles.button,
        isSignup ? styles.signupButton : !isGuest && styles.loginButton,
        loading && styles.buttonDisabled,
      ]}
      disabled={loading}
      onPress={onPress}
    >
      {loading ? (
        <ActivityIndicator color="#333" />
      ) : (
        <Text
          style={[
            styles.buttonText,
            isSignup
              ? styles.signupButtonText
              : isGuest
                ? styles.guestButtonText
                : styles.loginButtonText,
          ]}
        >
          {buttonText}
        </Text>
      )}
    </Pressable>
  );
};

export default AuthButton;

const styles = StyleSheet.create({
  button: {
    width: "100%",
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderRadius: 999,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 12,
  },

  signupButton: {
    backgroundColor: "#E8362B",
  },

  loginButton: {
    backgroundColor: "#E5E7EB",

    borderColor: "#D1D5DB",
  },

  buttonDisabled: {
    opacity: 0.6,
  },

  buttonText: {
    fontSize: 16,
    fontWeight: "700",
    letterSpacing: 0.3,
  },

  signupButtonText: {
    color: "#FFFFFF",
  },

  loginButtonText: {
    color: "#1F2937",
  },
  guestButton: {
    alignSelf: "center",
    paddingVertical: 8,
    paddingHorizontal: 12,
    marginTop: 12,
  },

  guestButtonText: {
    fontSize: 14,
    color: "#6B7280",
    fontWeight: "400",
  },
});
