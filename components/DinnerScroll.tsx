import { useState } from "react";
import {
    FlatList,
    NativeScrollEvent,
    NativeSyntheticEvent,
    StyleSheet,
    useWindowDimensions,
    View,
} from "react-native";
import { dinner } from "../constant/dinner";
import { TodaysCard } from "./TodaysCard";

const DinnerScroll = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const { width } = useWindowDimensions();

  const handleSwipe = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const offsetX = event.nativeEvent.contentOffset.x;
    const screenWidth = event.nativeEvent.layoutMeasurement.width;
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={dinner}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id.toString()}
        onMomentumScrollEnd={handleSwipe}
        renderItem={({ item }) => (
          <View style={[styles.page, { width: width }]}>
            <TodaysCard
              time={item.time}
              title={item.title}
              image={item.image}
            />
          </View>
        )}
      />
    </View>
  );
};

export default DinnerScroll;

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
