import { Asset } from "expo-asset";
import { Image } from "expo-image";
import { Link } from "expo-router";
import { Pressable, Text, View } from "react-native";

export default function ScreenHome() {
  const screenIcon = Asset.fromModule(
    require("../../../assets/images/tabIcons/screen.svg"),
  ).uri;

  const ImageScreen = Asset.fromModule(
    require("../../../assets/images/tabIcons/screen2.svg"),
  ).uri;

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: "#FFFFFF",
        justifyContent: "space-between", // Otomatis membagi ruang atas, tengah, bawah
      }}
    >
      {/* 1. Navbar (Atas) */}
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          paddingHorizontal: 20,
          paddingVertical: 16,
        }}
      >
        <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
          <Image
            source={{ uri: screenIcon }}
            style={{ width: 40, height: 40 }}
          />
          <Text style={{ fontSize: 20, fontWeight: "bold" }}>JobSearch</Text>
        </View>

        {/* <Link href="/portal" asChild>
          <Pressable hitSlop={10}>
            <Text style={{ color: "#555", fontWeight: "500" }}>Lewati</Text>
          </Pressable>
        </Link> */}
      </View>

      {/* 2. Content (Tengah - Fleksibel mengikuti lebar layar) */}
      <View style={{ paddingHorizontal: 20, gap: 16 }}>
        <Image
          source={{ uri: ImageScreen }}
          style={{
            width: "100%", // Mengikuti lebar layar dikurangi padding
            aspectRatio: 16 / 9, // Tinggi otomatis proporsional di semua HP
            borderRadius: 20,
          }}
          contentFit="cover"
        />

        <View style={{ gap: 8 }}>
          <Text
            style={{
              fontWeight: "bold",
              fontSize: 24,
              color: "black",
              lineHeight: 32,
            }}
          >
            Cari Kerja yang{"\n"}cocok, tanpa ribet
          </Text>

          <Text
            style={{
              fontWeight: "normal",
              fontSize: 14,
              color: "#555",
              lineHeight: 20,
            }}
          >
            Info gaji sudah jelas sejak awal, lamar langsung ke perusahaan, dan
            pantau progresnya di satu tempat.
          </Text>
        </View>
      </View>

      {/* 3. Tombol Masuk / Register (Bawah) */}
      <View style={{ paddingHorizontal: 20, paddingBottom: 24, gap: 12 }}>
        <Link href="/login" asChild>
          <Pressable
            style={{
              backgroundColor: "#007AFF",
              paddingVertical: 14,
              borderRadius: 12,
              alignItems: "center",
            }}
          >
            <Text style={{ color: "white", fontWeight: "bold", fontSize: 16 }}>
              Masuk
            </Text>
          </Pressable>
        </Link>

        <Link href="/register" asChild>
          <Pressable
            style={{
              backgroundColor: "#f7f7f7",
              paddingVertical: 14,
              borderRadius: 12,
              alignItems: "center",
              borderWidth: 1,
              borderColor: "#E0E0E0",
            }}
          >
            <Text style={{ color: "black", fontWeight: "bold", fontSize: 16 }}>
              Buat Akun Baru
            </Text>
          </Pressable>
        </Link>
      </View>
    </View>
  );
}
