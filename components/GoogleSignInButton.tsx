import { Image } from "expo-image";
import { useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { signInWithGoogle } from "../lib/signInWithGoogle";

export function GoogleSignInButton() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const handlePress = async () => {
    setError("");
    setSuccessMessage("");
    setLoading(true);

    try {
      const data = await signInWithGoogle();

      if (data) {
        setSuccessMessage("Sign-in with Google successful!");
        // console.log("Sign-in with Google successful:", data);
      }
    } catch (e) {
      console.error("Button error:", e);
      setError("Error signing in");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      {successMessage ? (
        <Text style={styles.successText}>{successMessage}</Text>
      ) : null}

      {error ? <Text style={styles.errorText}>{error}</Text> : null}

      <Pressable
        style={({ pressed }) => [
          styles.button,
          pressed && styles.buttonPressed,
          loading && styles.buttonDisabled,
        ]}
        onPress={handlePress}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#374151" size="small" />
        ) : (
          <>
            <Image
              source={{
                uri: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3c/Google_Favicon_2025.svg/250px-Google_Favicon_2025.svg.png",
              }}
              style={styles.googleIcon}
              contentFit="contain"
            />

            <Text style={styles.buttonText}>Continue with Google</Text>
          </>
        )}
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
  },

  button: {
    width: "100%",
    height: 54,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#DADCE0",
    borderRadius: 999,
    paddingHorizontal: 16,
  },

  buttonPressed: {
    backgroundColor: "#F8F9FA",
  },

  buttonDisabled: {
    opacity: 0.6,
  },

  googleIcon: {
    width: 20,
    height: 20,
  },

  buttonText: {
    fontSize: 15,
    fontWeight: "600",
    color: "#3C4043",
  },

  successText: {
    fontSize: 13,
    color: "#16A34A",
    marginBottom: 8,
    textAlign: "center",
  },

  errorText: {
    fontSize: 13,
    color: "#EF4444",
    marginBottom: 8,
    textAlign: "center",
  },
});
