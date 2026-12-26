import Lucide from "@react-native-vector-icons/lucide";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import {
  Pressable,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function LupaPassword() {
  const router = useRouter();

  return (
    <SafeAreaView style={{ backgroundColor: "#FFFFFF", flex: 1 }}>
      <View style={{ flex: 1, width: "90%", margin: "auto" }}>
        {/* Navbar */}
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            marginTop: 20,
          }}
        >
          <TouchableOpacity
            onPress={() => {
              router.back();
            }}
            style={{
              width: 40,
              height: 40,
              backgroundColor: "#CEE9DC",
              justifyContent: "center",
              alignItems: "center",
              borderRadius: 999,
            }}
          >
            <Lucide name="arrow-left" size={24} />
          </TouchableOpacity>

          <View>
            <Image
              source={require("../../assets/images/tabIcons/screen.svg")}
              style={{ width: 35, height: 35 }}
            />
          </View>
        </View>

        {/* Halaman */}

        <View style={{ marginTop: 20 }}>
          <View>
            <Text style={{ fontSize: 25, fontWeight: "bold" }}>
              Atur ulang kata sandi
            </Text>
            <Text>
              Kami mengirim tautan pengaturan ulang ke email yang terdaftar.
            </Text>
          </View>

          <View style={{ marginTop: 30 }}>
            <View>
              <Text style={{ fontSize: 16, fontWeight: "bold" }}>
                Email Terdaftar
              </Text>
            </View>

            <View style={{ marginTop: 10 }}>
              <TextInput
                placeholder="example@gmail.com"
                style={{
                  borderColor: "black",
                  borderWidth: 1.5,
                  borderRadius: 10,
                  paddingLeft: 10,
                }}
              />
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
                    style={{
                      textAlign: "center",
                      fontSize: 13,
                      color: "white",
                    }}
                  >
                    Reset password
                  </Text>
                </Pressable>
              </View>
            </View>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}
