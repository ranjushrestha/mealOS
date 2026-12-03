import { BricolageGrotesque_700Bold } from "@expo-google-fonts/bricolage-grotesque/700Bold";
import { useFonts } from "@expo-google-fonts/bricolage-grotesque/useFonts";
import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { Text, View } from "react-native";

type TodaysCardProps = {
  time: string;
  title: string;
  image: any;
};

export const TodaysCard = ({ time, title, image }: TodaysCardProps) => {
  const [fontsLoaded] = useFonts({
    BricolageGrotesque_700Bold,
  });

  if (!fontsLoaded) return null;

  return (
    <View style={{ padding: 8 }}>
      <View
        style={{
          position: "relative",
          borderRadius: 30,
          overflow: "hidden",
        }}
      >
        <Image
          source={image}
          style={{ width: "100%", height: 250 }}
          contentFit="cover"
        />

        <View
          style={{
            position: "absolute",
            bottom: 20,
            left: 20,
            right: 20,
          }}
        >
          <Text style={{ color: "#fff", fontSize: 16, fontWeight: "800" }}>
            {time}
          </Text>

          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              marginTop: 6,
              gap: 12,
            }}
          >
            <Text
              style={{
                fontFamily: "BricolageGrotesque_700Bold",
                fontSize: 24,
                color: "#fff",
                flex: 1,
                marginRight: 12,
              }}
            >
              {title}
            </Text>

            <View
              style={{
                backgroundColor: "#fff",
                height: 50,
                width: 50,
                borderRadius: 999,
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Ionicons name="arrow-forward" size={24} />
            </View>
          </View>
        </View>
      </View>
    </View>
  );
};
