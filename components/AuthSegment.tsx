// import { useLocalSearchParams } from "expo-router";
// import { useEffect, useState } from "react";
// import { Pressable, StyleSheet, Text, View } from "react-native";
// import Animated, {
//     useAnimatedStyle,
//     useSharedValue,
//     withSpring,
// } from "react-native-reanimated";

// import Login from "./LoginForm";
// import SignUp from "./SignUpForm";

// const AuthSegment = () => {
//   const { mode } = useLocalSearchParams<{
//     mode?: "login" | "signup";
//   }>();

//   const [activeTab, setActiveTab] = useState<"login" | "signup">(
//     mode === "signup" ? "signup" : "login",
//   );

//   const sliderPosition = useSharedValue(mode === "signup" ? 1 : 0);

//   const [containerWidth, setContainerWidth] = useState(0);

//   const animatedSliderStyle = useAnimatedStyle(() => {
//     return {
//       transform: [
//         {
//           translateX: sliderPosition.value * (containerWidth / 2),
//         },
//       ],
//     };
//   });

//   useEffect(() => {
//     if (mode === "login" || mode === "signup") {
//       setActiveTab(mode);

//       sliderPosition.value = withSpring(mode === "signup" ? 1 : 0);
//     }
//   }, [mode]);

//   const handleLogin = () => {
//     setActiveTab("login");
//     sliderPosition.value = withSpring(0);
//   };

//   const handleSignup = () => {
//     setActiveTab("signup");
//     sliderPosition.value = withSpring(1);
//   };

//   return (
//     <View style={styles.container}>
//       {/* Tabs */}
//       <View
//         style={styles.tabContainer}
//         onLayout={(event) => {
//           setContainerWidth(event.nativeEvent.layout.width);
//         }}
//       >
//         {/* Animated Slider */}
//         <Animated.View
//           style={[
//             styles.slider,
//             {
//               width: containerWidth / 2,
//             },
//             animatedSliderStyle,
//           ]}
//         />

//         {/* Login */}
//         <Pressable style={styles.tab} onPress={handleLogin}>
//           <Text
//             style={[
//               styles.tabText,
//               activeTab === "login" && styles.activeTabText,
//             ]}
//           >
//             Log in
//           </Text>
//         </Pressable>

//         {/* Sign Up */}
//         <Pressable style={styles.tab} onPress={handleSignup}>
//           <Text
//             style={[
//               styles.tabText,
//               activeTab === "signup" && styles.activeTabText,
//             ]}
//           >
//             Sign up
//           </Text>
//         </Pressable>
//       </View>

//       {/* Forms */}
//       <View>{activeTab === "signup" ? <SignUp /> : <Login />}</View>
//     </View>
//   );
// };

// export default AuthSegment;

// const styles = StyleSheet.create({
//   container: {
//     width: "100%",
//   },

//   tabContainer: {
//     flexDirection: "row",
//     backgroundColor: "#E5E5EA",
//     borderRadius: 25,
//     marginVertical: 16,
//     position: "relative",
//   },

//   slider: {
//     position: "absolute",
//     top: 0,
//     left: 0,
//     height: "100%",
//     backgroundColor: "#FFFFFF",
//     borderRadius: 25,
//   },

//   tab: {
//     flex: 1,
//     alignItems: "center",
//     justifyContent: "center",
//     paddingVertical: 14,
//     borderRadius: 25,
//     zIndex: 1,
//   },

//   tabText: {
//     color: "#050505dc",
//     fontSize: 14,
//     fontWeight: "500",
//   },

//   activeTabText: {
//     color: "#000",
//     fontWeight: "600",
//   },
// });

import React, { useCallback, useEffect, useRef, useState } from "react";

import { useLocalSearchParams } from "expo-router";

import {
  Animated,
  Easing,
  Pressable,
  StyleSheet,
  Text,
  View,
  type LayoutChangeEvent,
} from "react-native";

import { useReducedMotion } from "react-native-reanimated";

import { GoogleSignInButton } from "./GoogleSignInButton";
import Login from "./LoginForm";
import SignUp from "./SignUpForm";

interface SegmentBarLayout {
  barWidth: number;
  positionRef: React.MutableRefObject<number>;
  initializedRef: React.MutableRefObject<boolean>;
  onLayout: (event: LayoutChangeEvent) => void;
}

// Measures the tab container and positions the slider initially
function useSegmentBarLayout(
  activeIndex: number,
  optionCount: number,
  translateX: Animated.Value,
): SegmentBarLayout {
  const [barWidth, setBarWidth] = useState(0);

  const positionRef = useRef(0);
  const initializedRef = useRef(false);

  const onLayout = useCallback(
    (event: LayoutChangeEvent) => {
      const width = event.nativeEvent.layout.width;

      if (!initializedRef.current && optionCount > 0) {
        positionRef.current = activeIndex * (width / optionCount);

        translateX.setValue(positionRef.current);

        initializedRef.current = true;
      }

      setBarWidth((current) => (current === width ? current : width));
    },
    [activeIndex, optionCount, translateX],
  );

  return {
    barWidth,
    positionRef,
    initializedRef,
    onLayout,
  };
}

// Handles the actual slider animation
function segmentAnimation(translateX: Animated.Value, target: number) {
  const animation = Animated.timing(translateX, {
    duration: 400,
    toValue: target,
    useNativeDriver: true,
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  animation.start();

  return animation;
}

// Moves the slider whenever the selected tab changes
function useSegmentSlide({
  activeIndex,
  segmentWidth,
  reduceMotion,
  translateX,
  positionRef,
  initializedRef,
}: {
  activeIndex: number;
  segmentWidth: number;
  reduceMotion: boolean;
  translateX: Animated.Value;
  positionRef: React.MutableRefObject<number>;
  initializedRef: React.MutableRefObject<boolean>;
}) {
  useEffect(() => {
    if (segmentWidth <= 0 || activeIndex < 0) return;

    const target = activeIndex * segmentWidth;

    if (!initializedRef.current) {
      translateX.setValue(target);
      positionRef.current = target;
      initializedRef.current = true;

      return;
    }

    if (positionRef.current === target) return;

    positionRef.current = target;

    if (reduceMotion) {
      translateX.setValue(target);
      return;
    }

    const animation = segmentAnimation(translateX, target);

    return () => animation.stop();
  }, [
    activeIndex,
    segmentWidth,
    reduceMotion,
    translateX,
    positionRef,
    initializedRef,
  ]);
}

const AuthSegment = () => {
  const { mode } = useLocalSearchParams<{
    mode?: "login" | "signup";
  }>();

  const reduceMotion = useReducedMotion();

  // Currently selected tab
  const [activeTab, setActiveTab] = useState<"login" | "signup">(
    mode === "signup" ? "signup" : "login",
  );

  // Animated horizontal position
  const [translateX] = useState(() => new Animated.Value(0));

  // Find the selected tab index
  const activeIndex = activeTab === "login" ? 0 : 1;

  // Measure the tab container
  const layout = useSegmentBarLayout(activeIndex, 2, translateX);

  // Calculate the width of one tab; -8 becasue we added paddingVertical:4
  const segmentWidth = (layout.barWidth - 8) / 2;

  // Run slider animation
  useSegmentSlide({
    activeIndex,
    segmentWidth,
    reduceMotion,
    translateX,
    positionRef: layout.positionRef,
    initializedRef: layout.initializedRef,
  });

  // Synchronize selected tab with route parameter
  useEffect(() => {
    if (mode === "login" || mode === "signup") {
      setActiveTab(mode);
    }
  }, [mode]);

  // Login button handler
  const handleLogin = () => {
    setActiveTab("login");
  };

  // Signup button handler
  const handleSignup = () => {
    setActiveTab("signup");
  };

  return (
    <View style={styles.container}>
      {/* Tabs */}
      <View style={styles.tabContainer} onLayout={layout.onLayout}>
        {/* Sliding indicator */}
        {segmentWidth > 0 && (
          <Animated.View
            pointerEvents="none"
            style={[
              styles.slider,
              {
                width: segmentWidth,
                backgroundColor: "#FFFFFF",
              },
              {
                transform: [{ translateX }],
              },
            ]}
          />
        )}

        {/* Login tab */}
        <Pressable style={styles.tab} onPress={handleLogin}>
          <Text
            style={[
              styles.tabText,
              activeTab === "login" && styles.activeTabText,
            ]}
          >
            Log in
          </Text>
        </Pressable>

        {/* Signup tab */}
        <Pressable style={styles.tab} onPress={handleSignup}>
          <Text
            style={[
              styles.tabText,
              activeTab === "signup" && styles.activeTabText,
            ]}
          >
            Sign up
          </Text>
        </Pressable>
      </View>

      <GoogleSignInButton />

      {/* <AppleSignInButton /> */}

      <Text style={styles.dividerText}>or</Text>
      {/* Forms */}
      <View>{activeTab === "signup" ? <SignUp /> : <Login />}</View>
    </View>
  );
};

export default AuthSegment;

const styles = StyleSheet.create({
  container: {
    width: "100%",
  },

  tabContainer: {
    flexDirection: "row",
    backgroundColor: "#E5E5EA",
    borderRadius: 999,
    marginVertical: 16,
    position: "relative",
  },

  slider: {
    position: "absolute",
    top: 4,
    left: 4,
    bottom: 4,
    borderRadius: 25,
  },

  tab: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 18,
    borderRadius: 25,
    zIndex: 1,
  },

  tabText: {
    color: "#050505dc",
    fontSize: 14,
    fontWeight: "500",
  },

  activeTabText: {
    color: "#000000",
    fontWeight: "700",
  },

  dividerText: {
    textAlign: "center",
    margin: 12,
    color: "#888e97",
  },
});
