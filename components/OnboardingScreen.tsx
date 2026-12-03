import { Image } from "expo-image";
import { useState } from "react";
import {
    FlatList,
    NativeScrollEvent,
    NativeSyntheticEvent,
    StyleSheet,
    Text,
    useWindowDimensions,
    View,
} from "react-native";
import { meals } from "../constant/carousel";
import PaginationIndicator from "./PaginationIndicator";

const OnboardingScreen = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const { width } = useWindowDimensions();
  const pageWidth = width - 24;

  const handleSwipe = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const offsetX = event.nativeEvent.contentOffset.x;
    const screenWidth = event.nativeEvent.layoutMeasurement.width;
    const index = Math.round(offsetX / screenWidth);

    setActiveIndex(index);
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={meals}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id.toString()}
        onMomentumScrollEnd={handleSwipe}
        renderItem={({ item }) => (
          <View style={[styles.page, { width: pageWidth }]}>
            <Image
              source={item.src}
              style={styles.heroImage}
              contentFit="cover"
            />
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.description}>{item.description}</Text>
          </View>
        )}
      />

      <PaginationIndicator total={meals.length} activeIndex={activeIndex} />
    </View>
  );
};

export default OnboardingScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
  },
  page: {
    flex: 1,
    justifyContent: "center",
    // alignItems: "center",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
  },
  description: {
    fontSize: 16,

    marginTop: 12,
  },
  heroImage: {
    width: "100%",
    height: 350,
    borderRadius: 18,
    marginBottom: 24,
  },
});
