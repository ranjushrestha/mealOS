import {
  GoogleSignin,
  statusCodes,
} from "@react-native-google-signin/google-signin";
import { supabase } from "./supabase";

export function configureGoogleSignIn() {
  GoogleSignin.configure({
    webClientId: process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID!,
    iosClientId: process.env.EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID!,
    scopes: ["profile", "email"],
  });
}

export async function signInWithGoogle() {
  try {
    const response = await GoogleSignin.signIn();

    if (response.type === "cancelled") {
      console.log("Google Sign-In cancelled by user");
      return null;
    }

    const idToken = response.data.idToken;
    console.log("Idtoken:", idToken);

    if (!idToken) {
      throw new Error("Google ID token not found");
    }

    console.log("Google ID token received successfully");

    const { data, error } = await supabase.auth.signInWithIdToken({
      provider: "google",
      token: idToken,
    });

    if (error) throw error;

    console.log("Supabase Google Sign-In successful:", data);

    return data;
  } catch (error: any) {
    console.error("Google Sign-In Error:", error);
    console.error("Error code:", error?.code);
    console.error("Error message:", error?.message);

    if (error?.code === statusCodes.IN_PROGRESS) {
      console.error("Sign-in already in progress");
    }

    throw error;
  }
}

export async function signOutFunc() {
  try {
    await GoogleSignin.signOut();
  } catch (error) {
    console.error("Google sign-out error:", error);
  }

  return await supabase.auth.signOut();
}
