import { Link } from "expo-router";
import { Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Portal() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "white", padding: 16 }}>
      <Link href={"/"} asChild>
        <Text style={{ fontSize: 20, fontWeight: "bold" }}>Portal</Text>
      </Link>
    </SafeAreaView>
  );
}
