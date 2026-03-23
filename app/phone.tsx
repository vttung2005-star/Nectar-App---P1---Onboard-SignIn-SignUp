import { View, TextInput, Pressable, Text, StyleSheet } from "react-native";
import { useRouter } from "expo-router";

export default function Phone() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Enter your mobile number</Text>

      <TextInput placeholder="+84" style={styles.input} />

      <Pressable style={styles.next} onPress={() => router.push("/otp")}>
        <Text style={{ color: "#fff" }}>→</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 18, marginBottom: 20 },
  input: { borderBottomWidth: 1, padding: 10 },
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