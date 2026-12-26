import Lucide from "@react-native-vector-icons/lucide";
import { Image } from "expo-image";
import { Pressable, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Home() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "white" }}>
      <View style={{ flex: 1 }}>
        {/* Navbar */}
        <View
          style={{
            width: "90%",
            margin: "auto",
            marginTop: 20,
            flexDirection: "row",
            alignItems: "center",
            // justifyContent: "space-between",
            gap: 10,
          }}
        >
          <Image
            source={require("../../assets/images/tabIcons/screen.svg")}
            style={{ width: 40, height: 40 }}
          />
          <Text style={{ color: "black", fontSize: 20, fontWeight: "medium" }}>
            JobsSearch
          </Text>
        </View>

        {/* Bottom Bar */}
        <View
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            backgroundColor: "#FFFFFF",
            borderTopWidth: 1,
            borderTopColor: "#F3F4F6",
            paddingVertical: 10,
          }}
        >
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-around",
            }}
          >
            {/* Menu 1: Aktif (dengan kapsul hijau pastel) */}
            <Pressable style={{ flex: 1, alignItems: "center", gap: 4 }}>
              <View
                style={{
                  backgroundColor: "#CEE9DC",
                  paddingHorizontal: 20,
                  paddingVertical: 6,
                  borderRadius: 999,
                }}
              >
                <Lucide name="home" size={20} color="#0B2E1E" />
              </View>
              <Text
                style={{ color: "#0B2E1E", fontSize: 12, fontWeight: "600" }}
              >
                Beranda
              </Text>
            </Pressable>

            {/* Menu 2 */}
            <Pressable style={{ flex: 1, alignItems: "center", gap: 4 }}>
              <View style={{ paddingHorizontal: 20, paddingVertical: 6 }}>
                <Lucide name="search" size={20} color="#4B5563" />
              </View>
              <Text style={{ color: "#4B5563", fontSize: 12 }}>Cari</Text>
            </Pressable>

            {/* Menu 3 */}
            <Pressable style={{ flex: 1, alignItems: "center", gap: 4 }}>
              <View style={{ paddingHorizontal: 20, paddingVertical: 6 }}>
                <Lucide name="briefcase" size={20} color="#4B5563" />
              </View>
              <Text style={{ color: "#4B5563", fontSize: 12 }}>Lamaran</Text>
            </Pressable>

            {/* Menu 4 */}
            <Pressable style={{ flex: 1, alignItems: "center", gap: 4 }}>
              <View style={{ paddingHorizontal: 20, paddingVertical: 6 }}>
                <Lucide name="user" size={20} color="#4B5563" />
              </View>
              <Text style={{ color: "#4B5563", fontSize: 12 }}>Profil</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}
