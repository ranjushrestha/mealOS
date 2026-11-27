import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { Control, Controller, FieldValues, Path } from "react-hook-form";
import { Pressable, Text, TextInput, View } from "react-native";

interface InputProps<T extends FieldValues> {
  control: Control<T>;
  name: Path<T>;
  placeholder: string;
  error?: string;
  secureTextEntry?: boolean;
}

const FormInput = <T extends FieldValues>({
  control,
  placeholder,
  name,
  error,
  secureTextEntry = false,
}: InputProps<T>) => {
  const [showPassword, setShowPassword] = useState(false);
  const isSecure = secureTextEntry && !showPassword;

  return (
    <View className="mb-6">
      <Controller
        control={control}
        name={name}
        render={({ field: { onChange, onBlur, value } }) => (
          <View className="flex-row items-center rounded-xl border border-gray-300 bg-white px-3 py-1">
            <TextInput
              className="mr-2 flex-1 text-base text-gray-900"
              placeholder={placeholder}
              placeholderTextColor="#9CA3AF"
              secureTextEntry={isSecure}
              onBlur={onBlur}
              onChangeText={onChange}
              value={value}
            />
            {secureTextEntry && (
              <Pressable onPress={() => setShowPassword((prev) => !prev)}>
                <Ionicons
                  name={showPassword ? "eye-off" : "eye"}
                  size={20}
                  color="#9CA3AF"
                />
              </Pressable>
            )}
          </View>
        )}
      />
      {error && <Text className="ml-1 mt-1 text-sm text-red-500">{error}</Text>}
    </View>
  );
};

export default FormInput;
