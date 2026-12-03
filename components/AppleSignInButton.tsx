// import * as AppleAuthentication from "expo-apple-authentication";
// import { StyleSheet, View } from "react-native";
// import { signInWithApple } from "../lib/signInWithApple";

// export default function AppleSignInButton() {
//   return (
//     <View style={styles.container}>
//       <AppleAuthentication.AppleAuthenticationButton
//         buttonType={AppleAuthentication.AppleAuthenticationButtonType.SIGN_IN}
//         buttonStyle={AppleAuthentication.AppleAuthenticationButtonStyle.BLACK}
//         cornerRadius={5}
//         style={styles.button}
//         onPress={async () => {
//           try {
//             const data = await signInWithApple();
//             if (data) {
//               console.log("Sign-in with Apple successful!");
//             }
//           } catch (e) {
//             console.error("Apple Button error:", e);
//           }
//         }}
//       />
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     alignItems: "center",
//     justifyContent: "center",
//   },
//   button: {
//     width: 200,
//     height: 44,
//   },
// });
