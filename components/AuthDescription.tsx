import { StyleSheet, Text, View } from "react-native";

interface Props {
  authTitle: string;
  authDescription: string;
}

const AuthDescription = ({ authTitle, authDescription }: Props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{authTitle}</Text>
      <Text style={styles.description}>{authDescription}</Text>
    </View>
  );
};

export default AuthDescription;

const styles = StyleSheet.create({
  container: {
    marginBottom: 4,
    gap: 8,
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    color: "#1F2937",
  },
  description: {
    fontSize: 14,
    color: "#6B7280",

    lineHeight: 21,
  },
});
