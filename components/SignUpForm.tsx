// import { Ionicons } from "@expo/vector-icons";
// import { zodResolver } from "@hookform/resolvers/zod";
// import { useState } from "react";
// import { Controller, useForm } from "react-hook-form";
// import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";

// import { SignUpFormData, signUpSchema } from "../../../lib/authSchemas";
// import { supabase } from "../../../lib/supabase";

// const SignUp = () => {
//   const [showPassword, setShowPassword] = useState(false);
//   const [authError, setAuthError] = useState<string | null>(null);
//   const [successMessage, setSuccessMessage] = useState("");

//   const {
//     control,
//     handleSubmit,
//     formState: { errors, isSubmitting },
//   } = useForm<SignUpFormData>({
//     resolver: zodResolver(signUpSchema),
//     defaultValues: {
//       fullName: "",
//       email: "",
//       password: "",
//     },
//   });

//   const onSubmit = async (data: SignUpFormData) => {
//     setAuthError(null);
//     setSuccessMessage("");

//     try {
//       const { data: authData, error } = await supabase.auth.signUp({
//         email: data.email,
//         password: data.password,
//         options: {
//           data: {
//             full_name: data.fullName,
//           },
//         },
//       });

//       if (error) {
//         setAuthError(error.message);
//         return;
//       }
//       if (authData.session) {
//         setSuccessMessage("Account created successfully!");
//       } else {
//         setAuthError("Something went wrong. Please try again.");
//       }
//     } catch (error) {
//       setAuthError("Unknown error. Please try again.");
//     }
//   };

//   return (
//     <View style={styles.formContainer}>
//       <Controller
//         control={control}
//         name="fullName"
//         render={({ field: { onChange, onBlur, value } }) => (
//           <TextInput
//             style={styles.inputStyle}
//             placeholder="Full Name"
//             placeholderTextColor="#9CA3AF"
//             autoCapitalize="words"
//             onBlur={onBlur}
//             onChangeText={onChange}
//             value={value}
//           />
//         )}
//       />
//       {errors.fullName && (
//         <Text style={styles.errorText}>{errors.fullName.message}</Text>
//       )}
//       <Controller
//         control={control}
//         name="email"
//         render={({ field: { onChange, onBlur, value } }) => (
//           <TextInput
//             style={styles.inputStyle}
//             placeholder="Email"
//             placeholderTextColor="#9CA3AF"
//             autoCapitalize="none"
//             keyboardType="email-address"
//             autoCorrect={false}
//             onBlur={onBlur}
//             onChangeText={onChange}
//             value={value}
//           />
//         )}
//       />
//       {errors.email && (
//         <Text style={styles.errorText}>{errors.email.message}</Text>
//       )}
//       {/* Password */}
//       <View style={styles.passwordContainer}>
//         <Controller
//           control={control}
//           name="password"
//           render={({ field: { onChange, onBlur, value } }) => (
//             <TextInput
//               style={styles.passwordInput}
//               placeholder="Password"
//               placeholderTextColor="#9CA3AF"
//               secureTextEntry={!showPassword}
//               autoCapitalize="none"
//               onBlur={onBlur}
//               onChangeText={onChange}
//               value={value}
//             />
//           )}
//         />

//         <Pressable
//           onPress={() => setShowPassword((prev) => !prev)}
//           style={styles.eyeButton}
//           accessibilityRole="button"
//           accessibilityLabel={showPassword ? "Hide password" : "Show password"}
//         >
//           <Ionicons
//             name={showPassword ? "eye-off" : "eye"}
//             size={20}
//             color="#9CA3AF"
//           />
//         </Pressable>
//       </View>
//       {errors.password && (
//         <Text style={styles.errorText}>{errors.password.message}</Text>
//       )}

//       {/* Confirm Password
//       <Controller
//         control={control}
//         name="confirmPassword"
//         render={({ field: { onChange, onBlur, value } }) => (
//           <TextInput
//             style={styles.inputStyle}
//             placeholder="Confirm Password"
//             placeholderTextColor="#9CA3AF"
//             secureTextEntry={!showPassword}
//             autoCapitalize="none"
//             onBlur={onBlur}
//             onChangeText={onChange}
//             value={value}
//           />
//         )}
//       />
//       {errors.confirmPassword && (
//         <Text style={styles.errorText}>{errors.confirmPassword.message}</Text>
//       )} */}
//       {authError && <Text style={styles.errorText}>{authError}</Text>}
//       {successMessage !== "" && (
//         <Text style={styles.successText}>{successMessage}</Text>
//       )}
//       <Pressable
//         style={[styles.submitButton, isSubmitting && styles.disabledButton]}
//         onPress={() => handleSubmit(onSubmit)()}
//         disabled={isSubmitting}
//       >
//         <Text style={styles.submitButtonText}>
//           {isSubmitting ? "Creating Account..." : "Create Account"}
//         </Text>
//       </Pressable>
//     </View>
//   );
// };

// export default SignUp;

// const styles = StyleSheet.create({
//   formContainer: {
//     padding: 20,
//     gap: 12,
//   },

//   inputStyle: {
//     borderRadius: 12,
//     paddingVertical: 14,
//     paddingHorizontal: 16,
//     borderColor: "#ebeef1",
//     borderWidth: 1,
//     backgroundColor: "#fff",
//   },

//   passwordContainer: {
//     flexDirection: "row",
//     alignItems: "center",
//     borderRadius: 12,
//     borderColor: "#ebeef1",
//     borderWidth: 1,
//     backgroundColor: "#fff",
//     paddingHorizontal: 16,
//   },

//   passwordInput: {
//     flex: 1,
//     paddingVertical: 14,
//   },

//   eyeButton: {
//     padding: 4,
//   },

//   errorText: {
//     marginLeft: 4,
//     marginTop: -6,
//     fontSize: 12,
//     color: "#ef4444",
//   },

//   successText: {
//     fontSize: 13,
//     color: "#16a34a",
//   },

//   submitButton: {
//     backgroundColor: "#E8362B",
//     paddingVertical: 15,
//     borderRadius: 20,
//     alignItems: "center",
//     marginTop: 8,
//   },

//   disabledButton: {
//     opacity: 0.6,
//   },

//   submitButtonText: {
//     color: "#fff",
//     fontSize: 16,
//     fontWeight: "600",
//   },
// });

import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { supabase } from "../lib/supabase";

const SignUp = () => {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [focusedField, setFocusedField] = useState("");

  const [errors, setErrors] = useState({
    fullName: "",
    email: "",
    password: "",
  });

  const [authError, setAuthError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateForm = () => {
    const newErrors = {
      fullName: "",
      email: "",
      password: "",
    };

    if (!fullName.trim()) {
      newErrors.fullName = "Full name is required";
    }

    if (!email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      newErrors.email = "Please enter a valid email";
    }

    if (!password) {
      newErrors.password = "Password is required";
    } else if (password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    setErrors(newErrors);

    return !Object.values(newErrors).some((error) => error !== "");
  };

  const onSubmit = async () => {
    setAuthError("");
    setSuccessMessage("");

    if (!validateForm()) return;

    setIsSubmitting(true);

    try {
      const { data, error } = await supabase.auth.signUp({
        email: email.trim(),
        password,
        options: {
          data: {
            full_name: fullName.trim(),
          },
        },
      });
      console.log("Sign-up response:", data);
      console.log("Sign-up error:", error);
      if (error) {
        setAuthError(error.message);
        return;
      }

      if (data.session) {
        setSuccessMessage("Account created successfully!");
      } else {
        setSuccessMessage(
          "Account created! Please check your email to verify it.",
        );
      }
    } catch (error) {
      setAuthError(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <View style={styles.formContainer}>
      {/* Full Name */}
      <TextInput
        style={[
          styles.inputStyle,
          focusedField === "fullName" && styles.focusedInput,
        ]}
        placeholder="Full Name"
        placeholderTextColor="#9CA3AF"
        value={fullName}
        onChangeText={(text) => {
          setFullName(text);
          setErrors((prev) => ({ ...prev, fullName: "" }));
          setAuthError("");
        }}
        onFocus={() => setFocusedField("fullName")}
        onBlur={() => setFocusedField("")}
        autoCapitalize="words"
      />
      {errors.fullName ? (
        <Text style={styles.errorText}>{errors.fullName}</Text>
      ) : null}

      {/* Email */}
      <TextInput
        style={[
          styles.inputStyle,
          focusedField === "email" && styles.focusedInput,
        ]}
        placeholder="Email"
        placeholderTextColor="#9CA3AF"
        value={email}
        onChangeText={(text) => {
          setEmail(text);
          setErrors((prev) => ({ ...prev, email: "" }));
          setAuthError("");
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

      {/* Password */}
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
            setAuthError("");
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
          accessibilityLabel={showPassword ? "Hide password" : "Show password"}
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

      {authError ? <Text style={styles.errorText}>{authError}</Text> : null}

      {successMessage ? (
        <Text style={styles.successText}>{successMessage}</Text>
      ) : null}

      <Pressable
        style={[styles.submitButton, isSubmitting && styles.disabledButton]}
        onPress={onSubmit}
        disabled={isSubmitting}
      >
        <Text style={styles.submitButtonText}>
          {isSubmitting ? "Creating Account..." : "Create Account"}
        </Text>
      </Pressable>
    </View>
  );
};

export default SignUp;

const styles = StyleSheet.create({
  formContainer: {},

  inputStyle: {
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

  errorText: {
    marginLeft: 4,
    marginTop: -6,
    fontSize: 12,
    color: "#EF4444",
  },

  successText: {
    fontSize: 13,
    color: "#16A34A",
  },

  submitButton: {
    backgroundColor: "#E8362B",
    paddingVertical: 15,
    borderRadius: 20,
    alignItems: "center",
    marginTop: 8,
  },

  disabledButton: {
    opacity: 0.6,
  },

  submitButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});
