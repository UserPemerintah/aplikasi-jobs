import Lucide from "@react-native-vector-icons/lucide";
import { Image } from "expo-image";
import { Link } from "expo-router";
import { useEffect, useState } from "react";
import { Keyboard, Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import JobsListing from "../components/ui/JobsListing";

export default function Home() {
  const [activeFilter, setActiveFilter] = useState("Semua");
  const [activeTab, setActiveTab] = useState("Beranda");
  const [keyboardVisible, setKeyboardVisible] = useState(false);

  const filters = ["Semua", "FreshGraduate", "Full Time", "Remote"];

  const navigation = [
    { name: "Beranda", icon: "home", link: "/home" },
    { name: "Cari", icon: "search", link: "/search" },
    { name: "Lamaran", icon: "briefcase", link: "/lamaran" },
    { name: "Profil", icon: "user", link: "/profile" },
  ];

  // Keyboard Listener
  useEffect(() => {
    const showSubscription = Keyboard.addListener("keyboardDidShow", () => {
      setKeyboardVisible(true);
    });

    const hideSubscription = Keyboard.addListener("keyboardDidHide", () => {
      setKeyboardVisible(false);
    });

    return () => {
      showSubscription.remove();
      hideSubscription.remove();
    };
  }, []);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "white" }}>
      <View style={{ flex: 1 }}>
        {/* Main Content */}
        <ScrollView
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={{
            paddingBottom: 110,
          }}
        >
          {/* Navbar */}
          <View
            style={{
              width: "90%",
              alignSelf: "center",
              marginTop: 20,
              flexDirection: "row",
              alignItems: "center",
              gap: 10,
              position: "",
            }}
          >
            <Image
              source={require("../../assets/images/tabIcons/screen.svg")}
              style={{ width: 40, height: 40 }}
            />

            <Text style={{ color: "black", fontSize: 20, fontWeight: "500" }}>
              JobsSearch
            </Text>
          </View>

          {/* Home Header */}
          <View
            style={{
              width: "90%",
              alignSelf: "center",
              marginTop: 20,
            }}
          >
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <View style={{ paddingRight: 10 }}>
                <Text style={{ fontSize: 16 }}>
                  Selamat Malem, Rado Hidayatulloh
                </Text>

                <View style={{ marginTop: 5 }}>
                  <Text style={{ fontSize: 20, fontWeight: "bold" }}>
                    Temukan pekerjaan yang
                  </Text>

                  <Text style={{ fontSize: 20, fontWeight: "bold" }}>
                    pas buatmu
                  </Text>
                </View>
              </View>

              <Image
                source={require("../../assets/images/tabIcons/screen.svg")}
                style={{
                  width: 50,
                  height: 50,
                  borderRadius: 100,
                }}
              />
            </View>

            {/* Search */}
            {/* <View style={{ marginTop: 30 }}>
              <View
                style={{
                  flexDirection: "row",
                  borderColor: "#636363ac",
                  borderWidth: 2,
                  borderRadius: 10,
                  alignItems: "center",
                  gap: 10,
                  paddingHorizontal: 12,
                }}
              >
                <Lucide name="search" size={20} color="#4B5563" />

                <TextInput
                  placeholder="cari posisi yang cocok untuk kamu"
                  style={{
                    flex: 1,
                    paddingVertical: 10,
                  }}
                />
              </View>
            </View> */}
          </View>

          {/* Filter Jobs */}
          <View
            style={{
              width: "90%",
              alignSelf: "center",
              marginTop: 50,
            }}
          >
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{
                flexDirection: "row",
                paddingBottom: 20,
                gap: 15,
              }}
            >
              {filters.map((filter) => {
                const isActive = activeFilter === filter;

                return (
                  <Pressable
                    key={filter}
                    onPress={() => setActiveFilter(filter)}
                    style={{
                      backgroundColor: isActive ? "#1a5627" : "#f1f1f1",
                      borderColor: isActive ? "#1a5627" : "#58585842",
                      borderWidth: 1,
                      padding: 8,
                      minWidth: filter === "Semua" ? 90 : 120,
                      borderRadius: 10,
                    }}
                  >
                    <Text
                      style={{
                        textAlign: "center",
                        color: isActive ? "white" : "#373636",
                        fontWeight: isActive ? "600" : "500",
                      }}
                    >
                      {filter}
                    </Text>
                  </Pressable>
                );
              })}
            </ScrollView>
          </View>

          {/* Jobs Listing */}
          <JobsListing />
        </ScrollView>

        {/* Bottom Navigation */}
        {!keyboardVisible && (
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
              zIndex: 100,
              elevation: 10,
            }}
          >
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-around",
              }}
            >
              {navigation.map((item) => {
                const isActive = activeTab === item.name;

                return (
                  <Link href={item.link} asChild key={item.name}>
                    <Pressable
                      key={item.name}
                      onPress={() => setActiveTab(item.name)}
                      style={{
                        flex: 1,
                        alignItems: "center",
                        gap: 4,
                      }}
                    >
                      <View
                        style={{
                          backgroundColor: isActive ? "#CEE9DC" : "transparent",
                          paddingHorizontal: 20,
                          paddingVertical: 6,
                          // borderRadius: 999,
                          borderRadius: isActive ? 10 : 0,
                        }}
                      >
                        <Lucide
                          name={item.icon}
                          size={20}
                          color={isActive ? "#0B2E1E" : "#4B5563"}
                          style={{ borderRadius: 10 }}
                        />
                      </View>

                      <Text
                        style={{
                          color: isActive ? "#0B2E1E" : "#4B5563",
                          fontSize: 12,
                          fontWeight: isActive ? "600" : "400",
                          borderRadius: 10,
                        }}
                      >
                        {item.name}
                      </Text>
                    </Pressable>
                  </Link>
                );
              })}
            </View>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}
