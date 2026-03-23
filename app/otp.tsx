import { View, TextInput, Pressable, Text, StyleSheet } from "react-native";
import { useRouter } from "expo-router";

export default function OTP() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Enter 4-digit code</Text>

      <View style={styles.row}>
        {[1,2,3,4].map((i) => (
          <TextInput key={i} style={styles.box} maxLength={1} />
        ))}
      </View>

      <Pressable style={styles.next} onPress={() => router.push("/location")}>
        <Text style={{ color: "#fff" }}>→</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 18, marginBottom: 20 },
  row: { flexDirection: "row", justifyContent: "space-between" },
  box: {
    borderWidth: 1,
    width: 60,
    height: 60,
    textAlign: "center",
    fontSize: 20,
  },
  next: {
    backgroundColor: "#53B175",
    width: 50,
    height: 50,
    borderRadius: 25,
    position: "absolute",
    right: 20,
    bottom: 50,
    justifyContent: "center",
    alignItems: "center",
  },
});