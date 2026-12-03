import * as AppleAuthentication from "expo-apple-authentication";
import { supabase } from "./supabase";

export async function signInWithApple() {
  try {
    const credential = await AppleAuthentication.signInAsync();

    if (!credential.identityToken) {
      throw new Error("Apple did not return an identity token");
    }

    const { data, error } = await supabase.auth.signInWithIdToken({
      provider: "apple",
      token: credential.identityToken,
    });

    if (error) throw error;

    return data;
  } catch (error: any) {
    if (error.code === "ERR_REQUEST_CANCELED") {
      console.log("User canceled the sign-in flow");
    } else {
      console.error("Error signing in with Apple:", error);
    }
  }
}
