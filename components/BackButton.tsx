import { Button, Host, Icon, Row, Text } from "@expo/ui";
import { useRouter } from "expo-router";

const BackButton = () => {
  const router = useRouter();
  return (
    <Host matchContents>
      <Button variant="text" onPress={() => router.back()}>
        <Row spacing={1} alignment="center">
          <Icon
            name={Icon.select({
              ios: "chevron.left",
              android: require("@expo/material-symbols/chevron-left.xml"),
            })}
            size={18}
            color="#E8362B"
          />
          <Text textStyle={{ color: "#E8362B" }}>Back</Text>
        </Row>
      </Button>
    </Host>
  );
};

export default BackButton;
