// import { Ionicons } from "@expo/vector-icons";
// import { zodResolver } from "@hookform/resolvers/zod";
// import { useState } from "react";
// import { Controller, useForm } from "react-hook-form";
// import {
//   ActivityIndicator,
//   KeyboardAvoidingView,
//   Platform,
//   Pressable,
//   ScrollView,
//   StyleSheet,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   View,
// } from "react-native";
// import { SignInFormData, signInSchema } from "../../../lib/authSchemas";
// import { supabase } from "../../../lib/supabase";

// const Login = () => {
//   const [signInError, setSignInError] = useState<string | null>(null);
//   const [successMessage, setSuccessMessage] = useState<string | null>(null);
//   const [showPassword, setShowPassword] = useState(false);

//   // const [formData, setFormData] = useState<SignInFormData>({
//   //   email: "",
//   //   password: "",
//   // });

//   const {
//     control,
//     handleSubmit,
//     formState: { errors, isSubmitting },
//   } = useForm<SignInFormData>({
//     resolver: zodResolver(signInSchema),
//     defaultValues: {
//       email: "",
//       password: "",
//     },
//   });

//   const onSubmit = async (data: SignInFormData) => {
//     setSignInError(null);
//     setSuccessMessage(null);

//     try {
//       const { error } = await supabase.auth.signInWithPassword({
//         email: data.email.trim(),
//         password: data.password,
//       });

//       if (error) {
//         setSignInError(error.message);
//         return;
//       }

//       setSuccessMessage("Logged in successfully!");
//     } catch (error) {
//       console.error("Unexpected login error:", error);

//       setSignInError(
//         error instanceof Error
//           ? error.message
//           : "Something went wrong. Please try again.",
//       );
//     }
//   };

//   // const handleSubmits = async (data) => {
//   //   setSignInError(null);

//   // }

//   return (
//     <KeyboardAvoidingView
//       behavior={Platform.OS === "ios" ? "padding" : "height"}
//     >
//       <ScrollView
//         style={styles.formContainer}
//         keyboardShouldPersistTaps="handled"
//         showsVerticalScrollIndicator={false}
//       >
//         {signInError && <Text style={styles.errorText}>{signInError}</Text>}

//         <Controller
//           control={control}
//           name="email"
//           render={({ field: { onChange, onBlur, value } }) => (
//             <TextInput
//               style={styles.inputContainer}
//               placeholder="Email Address"
//               placeholderTextColor="#9CA3AF"
//               keyboardType="email-address"
//               autoCapitalize="none"
//               autoCorrect={false}
//               onBlur={onBlur}
//               onChangeText={(text) => {
//                 onChange(text);
//                 setSignInError(null);
//                 setSuccessMessage(null);
//               }}
//               value={value}
//             />
//           )}
//         />

//         {errors.email && (
//           <Text style={styles.errorText}>{errors.email.message}</Text>
//         )}

//         <View style={styles.passwordContainer}>
//           <Controller
//             control={control}
//             name="password"
//             render={({ field: { onChange, onBlur, value } }) => (
//               <TextInput
//                 style={styles.passwordInput}
//                 placeholder="Password"
//                 placeholderTextColor="#9CA3AF"
//                 secureTextEntry={!showPassword}
//                 autoCapitalize="none"
//                 onBlur={onBlur}
//                 onChangeText={(text) => {
//                   onChange(text);
//                   setSignInError(null);
//                   setSuccessMessage(null);
//                 }}
//                 value={value}
//               />
//             )}
//           />

//           <Pressable
//             onPress={() => setShowPassword((prev) => !prev)}
//             style={styles.eyeButton}
//             accessibilityRole="button"
//             accessibilityLabel={
//               showPassword ? "Hide password" : "Show password"
//             }
//           >
//             <Ionicons
//               name={showPassword ? "eye-off" : "eye"}
//               size={20}
//               color="#9CA3AF"
//             />
//           </Pressable>
//         </View>

//         {errors.password && (
//           <Text style={styles.errorText}>{errors.password.message}</Text>
//         )}

//         {successMessage && (
//           <Text style={styles.successText}>{successMessage}</Text>
//         )}

//         <TouchableOpacity
//           style={[styles.loginButton, isSubmitting && styles.disabledButton]}
//           onPress={() => handleSubmit(onSubmit)()}
//           disabled={isSubmitting}
//           activeOpacity={0.85}
//         >
//           {isSubmitting ? (
//             <ActivityIndicator color="#fff" />
//           ) : (
//             <Text style={styles.loginButtonText}>Log in</Text>
//           )}
//         </TouchableOpacity>

//         {/* <TextInput
//           style={styles.inputContainer}
//           placeholder="Email"
//           placeholderTextColor="#9CA3AF"
//           value={formData.email}
//           onChangeText={(text) => setFormData({ ...formData, email: text })}
//         />
//         <TextInput
//           style={styles.inputContainer}
//           placeholder="Password"
//           placeholderTextColor="#9CA3AF"
//           value={formData.password}
//           onChangeText={(text) => setFormData({ ...formData, password: text })}
//           secureTextEntry={!showPassword}
//         />

//         <Pressable onPress={() => handleSubmits(formData)}>
//           <Text style={{ color: "#D54215", marginTop: 10 }}>Log in</Text>
//         </Pressable> */}
//       </ScrollView>
//     </KeyboardAvoidingView>
//   );
// };

// export default Login;

// const styles = StyleSheet.create({
//   formContainer: {
//     padding: 20,
//     gap: 12,
//   },

//   inputContainer: {
//     height: 56,
//     borderRadius: 12,
//     borderWidth: 1,
//     borderColor: "#D1D5DB",
//     backgroundColor: "#fff",
//     paddingHorizontal: 16,
//     fontSize: 16,
//     color: "#111827",
//   },

//   passwordContainer: {
//     height: 56,
//     flexDirection: "row",
//     alignItems: "center",
//     borderWidth: 1,
//     borderColor: "#D1D5DB",
//     borderRadius: 12,
//     backgroundColor: "#fff",
//   },

//   passwordInput: {
//     flex: 1,
//     height: "100%",
//     paddingHorizontal: 16,
//     fontSize: 16,
//     color: "#111827",
//   },

//   eyeButton: {
//     height: "100%",
//     justifyContent: "center",
//     paddingHorizontal: 16,
//   },

//   successText: {
//     fontSize: 13,
//     color: "#16a34a",
//   },

//   errorText: {
//     color: "#EF4444",
//     fontSize: 14,
//     marginTop: 6,
//     marginBottom: 8,
//   },

//   loginButton: {
//     backgroundColor: "#D54215",
//     paddingVertical: 12,
//     borderRadius: 8,
//     alignItems: "center",
//     marginTop: 16,
//   },

//   disabledButton: {
//     opacity: 0.6,
//   },

//   loginButtonText: {
//     color: "#FFFFFF",
//     fontSize: 16,
//     fontWeight: "bold",
//   },
// });

import { Ionicons } from "@expo/vector-icons";
import { jwtDecode } from "jwt-decode";
import { useState } from "react";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { supabase } from "../lib/supabase";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [focusedField, setFocusedField] = useState("");

  const [errors, setErrors] = useState({
    email: "",
    password: "",
  });

  const [signInError, setSignInError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateForm = () => {
    const newErrors = {
      email: "",
      password: "",
    };

    if (!email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      newErrors.email = "Please enter a valid email";
    }

    if (!password) {
      newErrors.password = "Password is required";
    }

    setErrors(newErrors);

    return !Object.values(newErrors).some(Boolean);
  };

  const onSubmit = async () => {
    setSignInError("");
    setSuccessMessage("");

    if (!validateForm()) return;

    setIsSubmitting(true);

    try {
      const { error, data } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (data?.session) {
        const token = data.session.access_token;

        // Decode the header
        const header = jwtDecode(token, { header: true });

        // Decode the payload
        const payload = jwtDecode(token);

        console.log("Header:", header);
        console.log("Payload:", payload);
      }
      console.log("Sign-in response:", data);
      console.log("Sign-in error:", error);
      if (error) {
        setSignInError(error.message);
        return;
      }

      setSuccessMessage("Logged in successfully!");
    } catch (error) {
      setSignInError(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView
        // style={styles.formContainer}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Email */}
        <TextInput
          style={[
            styles.inputContainer,
            focusedField === "email" && styles.focusedInput,
          ]}
          placeholder="Email Address"
          placeholderTextColor="#9CA3AF"
          value={email}
          onChangeText={(text) => {
            setEmail(text);
            setErrors((prev) => ({ ...prev, email: "" }));
            setSignInError("");
          }}
          onFocus={() => setFocusedField("email")}
          onBlur={() => setFocusedField("")}
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
        />

        {errors.email ? (
          <Text style={styles.errorText}>{errors.email}</Text>
        ) : null}

        <View
          style={[
            styles.passwordContainer,
            focusedField === "password" && styles.focusedInput,
          ]}
        >
          <TextInput
            style={styles.passwordInput}
            placeholder="Password"
            placeholderTextColor="#9CA3AF"
            value={password}
            onChangeText={(text) => {
              setPassword(text);
              setErrors((prev) => ({ ...prev, password: "" }));
              setSignInError("");
            }}
            onFocus={() => setFocusedField("password")}
            onBlur={() => setFocusedField("")}
            secureTextEntry={!showPassword}
            autoCapitalize="none"
          />

          <Pressable
            onPress={() => setShowPassword((prev) => !prev)}
            style={styles.eyeButton}
            accessibilityRole="button"
            accessibilityLabel={
              showPassword ? "Hide password" : "Show password"
            }
          >
            <Ionicons
              name={showPassword ? "eye-off" : "eye"}
              size={20}
              color="#9CA3AF"
            />
          </Pressable>
        </View>

        {errors.password ? (
          <Text style={styles.errorText}>{errors.password}</Text>
        ) : null}

        {signInError ? (
          <Text style={styles.errorText}>{signInError}</Text>
        ) : null}

        {successMessage ? (
          <Text style={styles.successText}>{successMessage}</Text>
        ) : null}

        <Pressable
          style={[styles.loginButton, isSubmitting && styles.disabledButton]}
          onPress={onSubmit}
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.loginButtonText}>Log in</Text>
          )}
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default Login;

const styles = StyleSheet.create({
  inputContainer: {
    height: 56,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#D1D5DB",
    backgroundColor: "#fff",
    paddingHorizontal: 16,
    fontSize: 16,
    color: "#111827",
    marginBottom: 12,
  },

  focusedInput: {
    borderColor: "#E8362B",
    borderWidth: 1.5,
  },

  passwordContainer: {
    height: 56,
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 18,
    backgroundColor: "#fff",
    marginBottom: 12,
  },

  passwordInput: {
    flex: 1,
    height: "100%",
    paddingHorizontal: 16,
    fontSize: 16,
    color: "#111827",
  },

  eyeButton: {
    height: "100%",
    justifyContent: "center",
    paddingHorizontal: 16,
  },

  successText: {
    fontSize: 13,
    color: "#16A34A",
    marginBottom: 8,
  },

  errorText: {
    color: "#EF4444",
    fontSize: 12,
    marginTop: -6,
    marginBottom: 12,
    marginLeft: 4,
  },

  loginButton: {
    backgroundColor: "#E8362B",
    paddingVertical: 15,
    borderRadius: 20,
    alignItems: "center",
    marginTop: 8,
  },

  disabledButton: {
    opacity: 0.6,
  },

  loginButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },
});
