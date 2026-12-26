import AntDesign from "@react-native-vector-icons/ant-design";
import { Lucide } from "@react-native-vector-icons/lucide";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  Pressable,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Register() {
  const [eye, setEye] = useState(false);
  const router = useRouter();

  // console.log(eye);

  return (
    <SafeAreaView style={{ backgroundColor: "white", flex: 1 }}>
      {/* Header Bar */}
      <View
        style={{
          paddingHorizontal: 20,
          paddingTop: 20,
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* Tombol Back (TouchableOpacity hanya di lingkaran ikon) */}
        <TouchableOpacity
          onPress={() => router.back()}
          style={{
            width: 40,
            height: 40,
            backgroundColor: "#CEE9DC",
            justifyContent: "center",
            alignItems: "center",
            borderRadius: 999,
          }}
        >
          <Lucide name="arrow-left" size={20} color="black" />
        </TouchableOpacity>

        {/* Icon Jobsearch */}
        <Image
          source={require("../../assets/images/tabIcons/screen.svg")}
          style={{ width: 35, height: 35 }}
        />
      </View>

      {/* Konten Utama */}
      <View style={{ flex: 1, paddingHorizontal: 20, marginTop: 40 }}>
        {/* Tampilan Text */}
        <View>
          <Text style={{ fontSize: 30, fontWeight: "500" }}>Buat akun</Text>
          <Text style={{ marginTop: 4, color: "#555" }}>
            Gratis untuk pencari kerja, cukup isi data dasar ini
          </Text>
        </View>

        {/* Tampilan Form */}
        <View style={{ paddingTop: 30, gap: 20 }}>
          {/* input nama */}
          <View style={{ gap: 5 }}>
            <Text style={{ fontSize: 13, fontWeight: "bold" }}>
              Nama Lengkap
            </Text>

            <View
              style={{
                borderColor: "black",
                borderWidth: 2,
                borderRadius: 10,
                // padding: 5,
                fontSize: 10,
                paddingLeft: 10,
              }}
            >
              <TextInput style={{}} placeholder="acount username" />
            </View>
          </View>

          {/* input email */}
          <View style={{ gap: 5 }}>
            <Text style={{ fontSize: 13, fontWeight: "bold" }}>Email</Text>

            <View
              style={{
                borderColor: "black",
                borderWidth: 2,
                borderRadius: 10,
                // padding: 5,
                fontSize: 10,
                paddingLeft: 10,
              }}
            >
              <TextInput style={{}} placeholder="example@gmil.com" />
            </View>
          </View>

          {/* input nomor whatsapp */}
          <View style={{ gap: 5 }}>
            <Text style={{ fontSize: 13, fontWeight: "bold" }}>
              No. Whatsapp
            </Text>

            <View
              style={{
                borderColor: "black",
                borderWidth: 2,
                borderRadius: 10,
                // padding: 5,
                fontSize: 10,
                paddingLeft: 10,
              }}
            >
              <TextInput style={{}} placeholder="+82" />
            </View>
          </View>

          <View style={{ gap: 5 }}>
            <View
              style={{ flexDirection: "row", justifyContent: "space-between" }}
            >
              <Text style={{ fontSize: 13, fontWeight: "bold" }}>
                Kata sandi
              </Text>
            </View>

            <View
              style={{
                borderColor: "black",
                borderWidth: 2,
                borderRadius: 10,
                // padding: 5,
                fontSize: 10,
                paddingLeft: 10,
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
                alignContent: "center",
              }}
            >
              <TextInput style={{}} placeholder="minimal 8 character" />

              <View style={{ position: "relative", right: 10 }}>
                {/* Ubah boolean true <-> false saat ikon ditekan */}
                <TouchableOpacity onPress={() => setEye(!eye)}>
                  <Lucide
                    name={eye ? "eye-off" : "eye"}
                    size={20}
                    color="#555"
                  />
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>

        {/* button send */}

        <View style={{ marginTop: 30 }}>
          <View>
            <Pressable
              style={{
                backgroundColor: "#1a5627",
                padding: 13,
                borderRadius: 13,
              }}
            >
              <Text
                style={{ textAlign: "center", fontSize: 13, color: "white" }}
              >
                Buat akun
              </Text>
            </Pressable>
          </View>
        </View>

        {/* atau login from */}

        <View style={{ marginTop: 30 }}>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
            <View
              style={{
                height: 2,
                backgroundColor: "#acacac",
                width: 20,
                flex: 1,
              }}
            />

            <View>
              <Text>atau</Text>
            </View>

            <View
              style={{
                height: 2,
                backgroundColor: "#acacac",
                width: 20,
                flex: 1,
              }}
            />
          </View>
        </View>

        {/* login from */}
        <View style={{ marginTop: 20 }}>
          <Pressable
            style={{
              flexDirection: "row",
              alignItems: "center",
              gap: 10,
              backgroundColor: "#edefd3",
              padding: 10,
              borderRadius: 10,
              justifyContent: "center",
            }}
          >
            <AntDesign name="google" size={24} />
            <Text>Lanjutkan dengan Google</Text>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}
