import { StyleSheet, View } from "react-native";

interface Props {
  total: number;
  activeIndex: number;
}

const PaginationIndicator = ({ total, activeIndex }: Props) => {
  return (
    <View style={styles.container}>
      {Array.from({ length: total }).map((_, index) => (
        <View
          key={index}
          style={[styles.dot, index === activeIndex && styles.activeDot]}
        />
      ))}
    </View>
  );
};

export default PaginationIndicator;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    marginVertical: 20,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 8,
    backgroundColor: "#C4C4CC",
  },
  activeDot: {
    width: 20,
    backgroundColor: "#FF3B1F",
  },
});
