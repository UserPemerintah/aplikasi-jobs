import { router } from "expo-router";
import { Pressable, Text, View } from "react-native";

export default function JobsListing() {
  const jobsList = [
    {
      id: 1,

      title: "Mobile UI/UX Designer",
      company: "Ruang Karya Digital",
      location: "Remote",
      typeWork: ["Remote", "Full-time"],
      salary: "11–15 jt/bln",
    },
    {
      id: 2,
      title: "Koordinator Rantai Pasok",
      company: "Logistik Prima",
      location: "Surabaya",
      typeWork: ["Kantor", "Full-time"],
      salary: "8–11 jt/bln",
    },
    {
      id: 3,
      title: "Koordinator Rantai Pasok",
      company: "Logistik Prima",
      location: "Surabaya",
      typeWork: ["Kantor", "Full-time"],
      salary: "8–11 jt/bln",
    },
  ];

  return (
    <View style={{ width: "90%", alignSelf: "center", marginTop: 10 }}>
      {/* Header */}
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 15,
        }}
      >
        <Text style={{ fontWeight: "bold", fontSize: 20 }}>
          Rekomendasi Untukmu
        </Text>

        <Text style={{ color: "#1a5627", fontWeight: "500" }}>Lihat semua</Text>
      </View>

      {/* Jobs List */}
      <View style={{ gap: 15 }}>
        {jobsList.map((job) => (
          <Pressable
            key={job.id}
            onPress={() => router.push(`/loker/${job.id}`)}
            style={{
              backgroundColor: "#FFFFFF",
              borderWidth: 1,
              borderColor: "#E5E7EB",
              borderRadius: 18,
              padding: 16,
              gap: 10,
            }}
          >
            {/* Title */}
            <Text style={{ fontSize: 17, fontWeight: "bold", color: "#222" }}>
              {job.title}
            </Text>

            {/* Company */}
            <Text style={{ color: "#666", fontSize: 14 }}>
              {job.company} · {job.location}
            </Text>

            {/* Work Type */}
            <View style={{ flexDirection: "row", gap: 8 }}>
              {job.typeWork.map((type, index) => (
                <View
                  key={index}
                  style={{
                    backgroundColor: "#F1F3F0",
                    paddingHorizontal: 10,
                    paddingVertical: 5,
                    borderRadius: 10,
                  }}
                >
                  <Text style={{ color: "#555", fontSize: 13 }}>{type}</Text>
                </View>
              ))}
            </View>

            {/* Divider */}
            <View
              style={{
                height: 1,
                backgroundColor: "#E5E5E5",
                marginVertical: 3,
              }}
            />

            {/* Salary */}
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <Text style={{ fontWeight: "600", fontSize: 15 }}>
                Rp {job.salary}
              </Text>

              <Text style={{ color: "#38845A", fontSize: 14 }}>
                Respon Cepat
              </Text>
            </View>
          </Pressable>
        ))}
      </View>
    </View>
  );
}
