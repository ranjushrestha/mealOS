import { Text, View } from "react-native";
import { Header } from "../../components/Header";

import { BricolageGrotesque_700Bold } from "@expo-google-fonts/bricolage-grotesque/700Bold";
import { useFonts } from "@expo-google-fonts/bricolage-grotesque/useFonts";
import { Ionicons } from "@expo/vector-icons";
import DinnerScroll from "../../components/DinnerScroll";
import { TodaysCard } from "../../components/TodaysCard";

const Today = () => {
  const [fontsLoaded] = useFonts({
    BricolageGrotesque_700Bold,
  });

  if (!fontsLoaded) {
    return null;
  }

  return (
    <View style={{ padding: 12 }}>
      <Header />

      <Text
        style={{
          fontFamily: "BricolageGrotesque_700Bold",
          fontSize: 30,
          marginBottom: 8,
          marginTop: 2,
          marginLeft: 12,
        }}
      >
        Good afternoon
      </Text>

      <Text
        style={{
          fontSize: 16,
          marginLeft: 12,
          marginBottom: 16,
          color: "#666",
        }}
      >
        Here's what to cook tonight.
      </Text>
      <TodaysCard
        time="Tonight's pick . 40min . 2 servings"
        title="Chicken & broccoli"
        image={require("../../assets/images/broccoli.png")}
      />

      <View
        style={{
          margin: 16,
          flexDirection: "row",
          justifyContent: "space-between",
        }}
      >
        <Text
          style={{
            fontSize: 26,
            fontFamily: "BricolageGrotesque_700Bold",
            color: "#000",
          }}
        >
          More dinners
        </Text>
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <Text style={{ color: "#E8362B", fontSize: 16, fontWeight: "600" }}>
            Browse all
          </Text>
          <Ionicons name="chevron-forward" size={24} color="#E8362B" />
        </View>
      </View>

      <DinnerScroll />
    </View>
  );
};

export default Today;
