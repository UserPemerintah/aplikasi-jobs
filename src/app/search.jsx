import Lucide from "@react-native-vector-icons/lucide";
import { Image } from "expo-image";
import { Link, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
  FlatList,
  Keyboard,
  Pressable,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

// Contoh Data Lowongan Pekerjaan
const DATA_JOBS = [
  {
    id: "1",
    title: "React Native Developer",
    company: "PT Teknologi Nusantara",
    location: "Jakarta Selatan",
    type: "Remote",
    salary: "Rp 10jt - 15jt",
    postedAt: "2 jam lalu",
  },
  {
    id: "2",
    title: "Mobile Developer (Expo)",
    company: "GoDigital Indonesia",
    location: "Bandung",
    type: "Hybrid",
    salary: "Rp 8jt - 12jt",
    postedAt: "5 jam lalu",
  },
  {
    id: "3",
    title: "Admin Project",
    company: "Karya Mandiri Sejahtera",
    location: "Bandar Lampung",
    type: "Remote",
    salary: "Rp 4,5jt - 6jt",
    postedAt: "1 hari lalu",
  },
  {
    id: "4",
    title: "Frontend Engineer",
    company: "FinTech Maju",
    location: "Surabaya",
    type: "On-site",
    salary: "Rp 9jt - 14jt",
    postedAt: "2 hari lalu",
  },
  {
    id: "5",
    title: "UI/UX Designer",
    company: "Kreatif Studio",
    location: "Yogyakarta",
    type: "Hybrid",
    salary: "Rp 7jt - 10jt",
    postedAt: "3 hari lalu",
  },
];

export default function SearchJobs() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("Cari");
  const [keyboardVisible, setKeyboardVisible] = useState(false);

  // State pencarian, fokus input, riwayat, filter, dan bookmark
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [showFilter, setShowFilter] = useState(false);
  const [selectedType, setSelectedType] = useState("Semua Tipe");
  const [savedJobs, setSavedJobs] = useState([]);

  const [riwayatSearch, setRiwayatSearch] = useState([
    { id: "1", name: "Admin project", type: "Remote" },
    { id: "2", name: "Mobile Developer", type: "Hybrid" },
  ]);

  const tipePekerjaan = ["Semua Tipe", "Remote", "Hybrid", "On-site"];

  const navigation = [
    { name: "Beranda", icon: "home", link: "/home" },
    { name: "Cari", icon: "search", link: "/search" },
    { name: "Lamaran", icon: "briefcase", link: "/lamaran" },
    { name: "Profil", icon: "user", link: "/profile" },
  ];

  // Filter daftar pekerjaan berdasarkan teks pencarian & tipe kerja
  const filteredJobs = DATA_JOBS.filter((job) => {
    const matchText =
      job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.location.toLowerCase().includes(searchQuery.toLowerCase());

    const matchType =
      selectedType === "Semua Tipe" || job.type === selectedType;

    return matchText && matchType;
  });

  const handleSearchSubmit = () => {
    setIsSearchFocused(false);
    const trimmed = searchQuery.trim();
    if (!trimmed) return;

    const filtered = riwayatSearch.filter(
      (item) => item.name.toLowerCase() !== trimmed.toLowerCase(),
    );

    const newItem = {
      id: Date.now().toString(),
      name: trimmed,
      type: selectedType,
    };

    setRiwayatSearch([newItem, ...filtered]);
  };

  const handleDeleteHistory = (id) => {
    setRiwayatSearch((prev) => prev.filter((item) => item.id !== id));
  };

  const toggleSaveJob = (id) => {
    setSavedJobs((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  useEffect(() => {
    const showSubscription = Keyboard.addListener("keyboardDidShow", () => {
      setKeyboardVisible(true);
    });

    const hideSubscription = Keyboard.addListener("keyboardDidHide", () => {
      setKeyboardVisible(false);
      setIsSearchFocused(false);
    });

    return () => {
      showSubscription.remove();
      hideSubscription.remove();
    };
  }, []);

  const RenderFilter = ({ tipePekerjaan, selectedType, setSelectedType }) => (
    <View
      style={{
        padding: 12,
        backgroundColor: "#F9FAFB",
        borderTopWidth: 2,
        borderTopColor: "black",
        gap: 8,
      }}
    >
      <Text style={{ fontSize: 12, fontWeight: "600", color: "#374151" }}>
        Tipe Kerja
      </Text>

      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
        {tipePekerjaan.map((tipe) => {
          const isSelected = selectedType === tipe;
          return (
            <TouchableOpacity
              key={tipe}
              onPress={() => setSelectedType(tipe)}
              style={{
                paddingHorizontal: 12,
                paddingVertical: 6,
                borderRadius: 20,
                borderWidth: 1.5,
                borderColor: isSelected ? "#0B2E1E" : "#D1D5DB",
                backgroundColor: isSelected ? "#CEE9DC" : "white",
              }}
            >
              <Text
                style={{
                  fontSize: 12,
                  fontWeight: isSelected ? "600" : "400",
                  color: isSelected ? "#0B2E1E" : "#4B5563",
                }}
              >
                {tipe}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );

  // Komponen Card Lowongan Pekerjaan
  const renderJobCard = ({ item }) => {
    const isSaved = savedJobs.includes(item.id);

    return (
      <TouchableOpacity
        activeOpacity={0.8}
        onPress={() => alert(`Membuka detail: ${item.title}`)}
        style={{
          borderWidth: 2,
          borderColor: "black",
          borderRadius: 12,
          padding: 16,
          marginBottom: 14,
          backgroundColor: "white",
          gap: 12,
        }}
      >
        {/* Baris Atas: Judul, Perusahaan, Bookmark */}
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "flex-start",
          }}
        >
          <View style={{ flex: 1, paddingRight: 10 }}>
            <Text
              style={{ fontSize: 17, fontWeight: "bold", color: "#111827" }}
            >
              {item.title}
            </Text>
            <Text style={{ fontSize: 14, color: "#4B5563", marginTop: 2 }}>
              {item.company}
            </Text>
          </View>

          <TouchableOpacity
            onPress={() => toggleSaveJob(item.id)}
            style={{
              padding: 8,
              borderRadius: 8,
              backgroundColor: isSaved ? "#CEE9DC" : "#F3F4F6",
            }}
          >
            <Lucide
              name="bookmark"
              size={18}
              color={isSaved ? "#0B2E1E" : "#4B5563"}
            />
          </TouchableOpacity>
        </View>

        {/* Baris Tengah: Badge Tipe Kerja & Lokasi */}
        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
          <View
            style={{
              backgroundColor: "#CEE9DC",
              paddingHorizontal: 10,
              paddingVertical: 4,
              borderRadius: 6,
            }}
          >
            <Text style={{ fontSize: 12, fontWeight: "600", color: "#0B2E1E" }}>
              {item.type}
            </Text>
          </View>

          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              gap: 4,
              backgroundColor: "#F3F4F6",
              paddingHorizontal: 10,
              paddingVertical: 4,
              borderRadius: 6,
            }}
          >
            <Lucide name="map-pin" size={12} color="#4B5563" />
            <Text style={{ fontSize: 12, color: "#4B5563" }}>
              {item.location}
            </Text>
          </View>
        </View>

        {/* Baris Bawah: Gaji & Waktu Posting */}
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            borderTopWidth: 1,
            borderTopColor: "#E5E7EB",
            paddingTop: 10,
          }}
        >
          <Text style={{ fontSize: 14, fontWeight: "700", color: "#0B2E1E" }}>
            {item.salary}
          </Text>
          <Text style={{ fontSize: 12, color: "#6B7280" }}>
            {item.postedAt}
          </Text>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "white" }}>
      <View style={{ flex: 1, width: "90%", alignSelf: "center" }}>
        {/* ================= HEADER TETAP (TIDAK IKUT SCROLL) ================= */}
        <View style={{ paddingBottom: 12 }}>
          {/* Navbar */}
          <View
            style={{
              marginTop: 20,
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <View
              style={{ flexDirection: "row", alignItems: "center", gap: 10 }}
            >
              <Image
                source={require("../../assets/images/tabIcons/screen.svg")}
                style={{ width: 40, height: 40 }}
              />
              <Text style={{ fontSize: 20, fontWeight: "bold" }}>
                JobsSearch
              </Text>
            </View>

            <TouchableOpacity
              style={{ borderRadius: 100, padding: 7, borderWidth: 2 }}
              onPress={() => {
                router.navigate("/jobssave");
              }}
            >
              <Lucide name="bookmark" size={20} />
            </TouchableOpacity>
          </View>

          {/* Kotak Pencarian + Filter + Riwayat */}
          <View
            style={{
              marginTop: 20,
              borderWidth: 2,
              borderRadius: 10,
              overflow: "hidden",
              backgroundColor: "white",
            }}
          >
            {/* Input Pencarian */}
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                gap: 8,
                paddingHorizontal: 10,
                paddingVertical: 4,
              }}
            >
              <Lucide name="search" size={20} />
              <TextInput
                placeholder="example : React Native"
                value={searchQuery}
                onChangeText={setSearchQuery}
                onFocus={() => setIsSearchFocused(true)}
                onSubmitEditing={handleSearchSubmit}
                returnKeyType="search"
                style={{ flex: 1 }}
              />

              {searchQuery.length > 0 && (
                <TouchableOpacity onPress={() => setSearchQuery("")}>
                  <Lucide name="x-circle" size={18} color="#6B7280" />
                </TouchableOpacity>
              )}

              <Pressable
                onPress={() => setShowFilter((prev) => !prev)}
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  gap: 5,
                  paddingHorizontal: 10,
                  paddingVertical: 6,
                  borderRadius: 8,
                  backgroundColor:
                    showFilter || selectedType !== "Semua Tipe"
                      ? "#CEE9DC"
                      : "#F3F4F6",
                }}
              >
                <Lucide
                  name="filter"
                  size={15}
                  color={
                    showFilter || selectedType !== "Semua Tipe"
                      ? "#0B2E1E"
                      : "black"
                  }
                />
                <Text
                  style={{
                    fontSize: 13,
                    fontWeight: "600",
                    color:
                      showFilter || selectedType !== "Semua Tipe"
                        ? "#0B2E1E"
                        : "black",
                  }}
                >
                  Filter
                </Text>
              </Pressable>
            </View>

            {/* Panel Filter */}
            {showFilter && (
              <RenderFilter
                tipePekerjaan={tipePekerjaan}
                selectedType={selectedType}
                setSelectedType={setSelectedType}
              />
            )}

            {/* Riwayat muncul saat input diklik/fokus */}
            {isSearchFocused && riwayatSearch.length > 0 && (
              <>
                <View style={{ height: 2, backgroundColor: "black" }} />

                <View style={{ padding: 10, gap: 10 }}>
                  <View
                    style={{
                      flexDirection: "row",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <Text
                      style={{
                        fontSize: 12,
                        color: "#6B7280",
                        fontWeight: "600",
                      }}
                    >
                      Pencarian Terakhir
                    </Text>
                    <TouchableOpacity onPress={() => setRiwayatSearch([])}>
                      <Text style={{ fontSize: 12, color: "#EF4444" }}>
                        Hapus Semua
                      </Text>
                    </TouchableOpacity>
                  </View>

                  {riwayatSearch.map((items) => (
                    <View
                      key={items.id}
                      style={{
                        flexDirection: "row",
                        alignItems: "center",
                        justifyContent: "space-between",
                      }}
                    >
                      <TouchableOpacity
                        onPress={() => {
                          setSearchQuery(items.name);
                          setSelectedType(items.type);
                          setIsSearchFocused(false);
                          Keyboard.dismiss();
                        }}
                        style={{
                          flex: 1,
                          flexDirection: "row",
                          gap: 8,
                          alignItems: "center",
                        }}
                      >
                        <Lucide name="clock" size={15} color="#6B7280" />
                        <Text style={{ fontWeight: "500" }}>{items.name}</Text>
                        <View
                          style={{
                            width: 4,
                            height: 4,
                            backgroundColor: "#6B7280",
                            borderRadius: 100,
                          }}
                        />
                        <Text style={{ color: "#6B7280", fontSize: 13 }}>
                          {items.type}
                        </Text>
                      </TouchableOpacity>

                      <TouchableOpacity
                        onPress={() => handleDeleteHistory(items.id)}
                        style={{ padding: 4 }}
                      >
                        <Lucide name="x" size={16} color="#6B7280" />
                      </TouchableOpacity>
                    </View>
                  ))}
                </View>
              </>
            )}
          </View>

          {/* Info Jumlah Hasil */}
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
              marginTop: 14,
            }}
          >
            <Text style={{ fontSize: 13, color: "#4B5563", fontWeight: "500" }}>
              Menampilkan {filteredJobs.length} lowongan
            </Text>
            {selectedType !== "Semua Tipe" && (
              <TouchableOpacity onPress={() => setSelectedType("Semua Tipe")}>
                <Text
                  style={{ fontSize: 12, color: "#0B2E1E", fontWeight: "600" }}
                >
                  Reset Filter ({selectedType})
                </Text>
              </TouchableOpacity>
            )}
          </View>
        </View>

        {/* ================= AREA SCROLL CARD PEKERJAAN ================= */}
        <FlatList
          data={filteredJobs}
          keyExtractor={(item) => item.id}
          renderItem={renderJobCard}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={{
            paddingTop: 4,
            paddingBottom: 90, // Ruang ekstra agar card paling bawah tidak tertutup Bottom Bar
          }}
          ListEmptyComponent={
            <View style={{ alignItems: "center", marginTop: 40, gap: 8 }}>
              <Lucide name="search-x" size={40} color="#9CA3AF" />
              <Text
                style={{ fontSize: 16, fontWeight: "600", color: "#374151" }}
              >
                Lowongan tidak ditemukan
              </Text>
              <Text
                style={{ fontSize: 13, color: "#6B7280", textAlign: "center" }}
              >
                Coba ubah kata kunci pencarian atau reset filter tipe kerja.
              </Text>
            </View>
          }
        />
      </View>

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
                        borderRadius: isActive ? 10 : 999,
                      }}
                    >
                      <Lucide
                        name={item.icon}
                        size={20}
                        color={isActive ? "#0B2E1E" : "#4B5563"}
                      />
                    </View>

                    <Text
                      style={{
                        color: isActive ? "#0B2E1E" : "#4B5563",
                        fontSize: 12,
                        fontWeight: isActive ? "600" : "400",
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
    </SafeAreaView>
  );
}
