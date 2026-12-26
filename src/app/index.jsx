import ScreenHome from "@/components/ui/ScreenHome";
import { StatusBar } from "expo-status-bar";
import { SafeAreaView } from "react-native-safe-area-context";
import "../global.css";

export default function HomeScreen() {
  return (
    <SafeAreaView
      edges={["top", "bottom"]}
      style={{
        flex: 1,
        backgroundColor: "#FFFFFF",
      }}
    >
      <StatusBar style="dark" />
      <ScreenHome />
    </SafeAreaView>
  );
}
